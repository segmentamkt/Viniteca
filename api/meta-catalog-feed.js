export default async function handler(req, res) {
  try {
    const baseUrl = process.env.PRESTASHOP_API_URL;
    const apiKey = process.env.PRESTASHOP_API_KEY;
    if (!baseUrl || !apiKey) {
      return res.status(500).send("Missing PrestaShop configuration");
    }

    const auth = Buffer.from(apiKey + ":").toString("base64");
    const headers = { Authorization: "Basic " + auth, Accept: "application/json" };
    const base = baseUrl.replace(/\/$/,"");
    const shopOrigin = new URL(baseUrl).origin;
    const landingOrigin = "https://viniteca.vercel.app";

    async function getJSON(path, params) {
      const url = new URL(base + path);
      Object.entries(params || {}).forEach(([k,v]) => url.searchParams.set(k,String(v)));
      const r = await fetch(url.toString(), { headers });
      if (!r.ok) throw new Error(path + " -> " + r.status);
      return r.json();
    }

    const [prodData, catData, stockData] = await Promise.all([
      getJSON("/products", {
        display: "full",
        limit: "0,1000",
        output_format: "JSON"
      }),
      getJSON("/categories", {
        display: "[id,name,link_rewrite]",
        limit: "0,1000",
        output_format: "JSON"
      }),
      getJSON("/stock_availables", {
        display: "[id,id_product,id_product_attribute,quantity,out_of_stock]",
        limit: "0,5000",
        output_format: "JSON"
      })
    ]);

    const cleanLang = (value) => {
      if (typeof value === "string") return value;
      if (Array.isArray(value)) {
        const first = value.find(x => x && typeof x.value === "string") || value[0];
        return typeof first === "string" ? first : (first?.value || "");
      }
      if (value && typeof value.value === "string") return value.value;
      return "";
    };

    const stripHtml = (value) => String(value || "")
      .replace(/<script[\s\S]*?<\/script>/gi," ")
      .replace(/<style[\s\S]*?<\/style>/gi," ")
      .replace(/<[^>]+>/g," ")
      .replace(/&nbsp;/gi," ")
      .replace(/&amp;/gi,"&")
      .replace(/&#039;/g,"'")
      .replace(/&quot;/gi,'"')
      .replace(/\s+/g," ")
      .trim();

    const csv = (value) => {
      const s = String(value ?? "");
      return '"' + s.replace(/"/g,'""') + '"';
    };

    const categories = new Map(
      (Array.isArray(catData.categories) ? catData.categories : []).map(c => [
        String(c.id),
        { name: cleanLang(c.name), slug: cleanLang(c.link_rewrite) }
      ])
    );

    const stockByProduct = new Map();
    for (const row of (Array.isArray(stockData.stock_availables) ? stockData.stock_availables : [])) {
      const id = String(row.id_product || "");
      if (!id) continue;
      const current = stockByProduct.get(id) || { quantity: 0, rows: 0, allowBackorder: false };
      current.quantity += Number(row.quantity || 0);
      current.rows += 1;
      current.allowBackorder = current.allowBackorder || String(row.out_of_stock) === "1";
      stockByProduct.set(id, current);
    }

    const isDemo = (p) => /hummingbird|demo_|framed poster|mug |cushion/i.test(
      [cleanLang(p.name), p.reference || ""].join(" ")
    );

    const rows = [];
    rows.push([
      "id","title","description","availability","condition","price",
      "link","image_link","product_type","custom_label_0"
    ].map(csv).join(","));

    for (const p of (Array.isArray(prodData.products) ? prodData.products : [])) {
      if (String(p.active) !== "1" || isDemo(p)) continue;

      const imageId = p.id_default_image && String(p.id_default_image) !== "0"
        ? String(p.id_default_image)
        : "";
      if (!imageId) continue;

      const categoryData = categories.get(String(p.id_category_default));
      const category = categoryData?.name || "Otros";
      const productSlug = cleanLang(p.link_rewrite);
      const categorySlug = categoryData?.slug || "";
      const productUrl = productSlug
        ? shopOrigin + "/" + (categorySlug ? encodeURIComponent(categorySlug) + "/" : "") + p.id + "-" + encodeURIComponent(productSlug) + ".html"
        : shopOrigin + "/index.php?controller=product&id_product=" + encodeURIComponent(p.id);

      const basePrice = Number.parseFloat(String(p.price || "0")) || 0;
      const price = basePrice > 0
        ? Math.round((basePrice * 1.18 + Number.EPSILON) * 100) / 100
        : 0;
      if (price <= 0) continue;

      const stock = stockByProduct.get(String(p.id));
      const availability = !stock || stock.quantity > 0 || stock.allowBackorder
        ? "in stock"
        : "out of stock";

      const name = cleanLang(p.name);
      const description = stripHtml(cleanLang(p.description_short) || cleanLang(p.description)) ||
        (name + " disponible en La Viniteca.");
      const landingUrl = landingOrigin + "/?product=ps-" + encodeURIComponent(p.id);
      const imageUrl = landingOrigin + "/api/prestashop-image?product=" +
        encodeURIComponent(p.id) + "&image=" + encodeURIComponent(imageId);

      rows.push([
        "ps-" + p.id,
        name,
        description.slice(0, 5000),
        availability,
        "new",
        price.toFixed(2) + " PEN",
        landingUrl,
        imageUrl,
        category,
        p.reference || ""
      ].map(csv).join(","));
    }

    res.setHeader("Content-Type","text/csv; charset=utf-8");
    res.setHeader("Content-Disposition",'inline; filename="viniteca-meta-catalog.csv"');
    res.setHeader("Cache-Control","public, s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).send(rows.join("\n"));
  } catch (error) {
    return res.status(500).send("Catalog feed error");
  }
}
