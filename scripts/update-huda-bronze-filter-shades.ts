/**
 * Huda Beauty Bronze Filter Palette: set the regular price to $58 and turn the
 * single "— Light" listing into one product with all 5 shades (Light, Medium,
 * Tan, Rich, Ultra Rich — the shade range on Sephora ME / hudabeauty.com).
 * Shade photos + swatches come from the Sephora ME tRPC API (P10064930);
 * img-product.sephora.me loads directly in the browser (see lib/images.ts).
 * Subcategory moves to "Bronzer & Contour" so the shade picker shows.
 * The 15% Huda sale (lib/brand-sale.ts) still applies on top: $58 → $49.
 *
 * Run:  npx tsx scripts/update-huda-bronze-filter-shades.ts [--dry-run]
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadDotenv(file: string): void {
  let text: string;
  try { text = readFileSync(resolve(process.cwd(), file), "utf8"); } catch { return; }
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const value = line.slice(eq + 1).trim().replace(/^['"]|['"]$/g, "");
    if (!process.env[key]) process.env[key] = value;
  }
}
loadDotenv(".env.local");
loadDotenv(".env");
import { getSql } from "../lib/db";

const PRODUCT_ID = "af8e5af8-6158-4b3d-8d21-cc803e52cf00";
const SEPHORA_PID = "P10064930";
const PRICE_USD = 58;
const PRICE_GBP = Math.round((PRICE_USD / 1.3) * 100) / 100;
const DRY = process.argv.includes("--dry-run");

const H = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36", Referer: "https://www.sephora.me/qa-en" };
type Img = { link?: string; disBaseLink?: string };
type Variant = { c_variation_attribute_name: string; swatchImage?: string; images?: Img[] };

async function main(): Promise<void> {
  const res = await fetch("https://www.sephora.me/api/trpc/products.getProductById?batch=1&input=" +
    encodeURIComponent(JSON.stringify({ "0": { json: { locale: "en-QA", productId: SEPHORA_PID } } })), { headers: H });
  const d = ((await res.json()) as any)[0].result.data.json;
  const shades = (d.c_variantsInfo as Variant[]).map((v, i) => {
    // images[0] (<sku>_swatch.jpg) is the per-shade palette shot; the rest are
    // shared alternates. Use the sephora.me CDN host, as add-sephora-collection-qa does.
    const u = v.images?.[0]?.disBaseLink || v.images?.[0]?.link;
    const image = u ? `${u.split("?")[0].replace(/^https:\/\/bkwk-prd\.my\.commercecloud\.salesforce\.com\//, "https://img-product.sephora.me/dw/image/v2/BKWK_PRD/")}?sw=1000&sm=fit&q=85` : null;
    return { name: v.c_variation_attribute_name.trim(), image, swatch: v.swatchImage ?? image, sort: (i + 1) * 10 };
  });
  for (const s of shades) console.log(`${s.name}\n  img ${s.image}\n  sw  ${s.swatch}`);
  if (shades.length !== 5 || shades.some((s) => !s.image)) throw new Error(`Expected 5 shades with images, got ${shades.length}`);
  if (DRY) return;

  const sql = getSql();
  const upd = (await sql`
    update products set
      name = 'Bronze Filter Palette 7.5g',
      subcategory = 'Bronzer & Contour',
      price_usd = ${PRICE_USD}, price_gbp = ${PRICE_GBP}, price_locked = true,
      light_shade_image_url = ${shades[0].image},
      variants_checked_at = now()
    where id = ${PRODUCT_ID}
    returning name, price_usd, price_gbp, subcategory
  `) as Array<Record<string, unknown>>;
  if (upd.length !== 1) throw new Error("Product not found");
  console.log("Updated:", upd[0]);
  for (const s of shades) {
    await sql`
      insert into product_variants (product_id, shade_name, shade_image_url, swatch_url, sort_order)
      values (${PRODUCT_ID}, ${s.name}, ${s.image}, ${s.swatch}, ${s.sort})
      on conflict (product_id, shade_name) do update set
        shade_image_url = excluded.shade_image_url, swatch_url = excluded.swatch_url, sort_order = excluded.sort_order
    `;
  }
  const v = await sql`select shade_name, sort_order from product_variants where product_id = ${PRODUCT_ID} order by sort_order`;
  console.log("Variants:", (v as Array<{ shade_name: string }>).map((x) => x.shade_name).join(", "));
}
main().catch((err) => { console.error("Failed:", err); process.exit(1); });
