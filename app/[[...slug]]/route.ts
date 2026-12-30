import { readFile } from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";

const serviceLinks = `
<nav dir="rtl" aria-label="خدمات فلو القابضة" style="background:#173b3a;color:#f7efe2;padding:28px 20px;font-family:'Segoe UI',Tahoma,Arial,sans-serif;text-align:center">
  <p style="margin:0 0 14px;font-weight:800;font-size:18px">خدمات فلو القابضة في المملكة العربية السعودية</p>
  <div style="display:flex;flex-wrap:wrap;gap:10px 22px;justify-content:center">
    <a href="/services/facility-maintenance-riyadh" style="color:#f7efe2;font-weight:600">صيانة وتشغيل مرافق في المملكة العربية السعودية</a>
    <a href="/services/emergency-maintenance-riyadh" style="color:#f7efe2;font-weight:600">صيانة طارئة في المملكة العربية السعودية</a>
    <a href="/services/spare-parts-supply" style="color:#f7efe2;font-weight:600">توريد قطع غيار</a>
    <a href="/services/interior-design-execution-riyadh" style="color:#f7efe2;font-weight:600">تصميم داخلي وتنفيذ في المملكة العربية السعودية</a>
  </div>
  <p style="margin:14px 0 0">الهاتف وواتساب: <a href="tel:+966592351040" style="color:#e0a458;font-weight:800">0592351040</a></p>
</nav>`;

export async function GET() {
  const rawHtml = await readFile(path.join(process.cwd(), "public", "model-index.html"), "utf8");
  const seoVerificationMeta = '<meta name="google-site-verification" content="zArzE0JWz5FeBXwvE32qHZtZK0AZcm-8cJ5c7R_2rU" />';
  let html = rawHtml.includes("google-site-verification") ? rawHtml : rawHtml.replace("</head>", seoVerificationMeta + "</head>");
  const gaTag = '<script async src="https://www.googletagmanager.com/gtag/js?id=G-Q97YGVE4R7"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag(\'js\',new Date());gtag(\'config\',\'G-Q97YGVE4R7\');</script>'; if (!html.includes("googletagmanager.com/gtag/js")) { html = html.includes("</head>") ? html.replace("</head>", gaTag + "</head>") : gaTag + html; } if (!html.includes("/services/facility-maintenance-riyadh")) {
    html = html.includes("</body>") ? html.replace("</body>", serviceLinks + "</body>") : html + serviceLinks;
  }
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate" } });
}
