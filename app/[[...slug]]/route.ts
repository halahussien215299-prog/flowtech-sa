import { readFile } from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET() {
  const rawHtml = await readFile(path.join(process.cwd(), "public", "model-index.html"), "utf8"); const seoVerificationMeta = '<meta name="google-site-verification" content="zArzE0JWz5FeBXwvE32qHZtZK0AZcm-821O12HV9cdc" /><meta name="msvalidate.01" content="E1C5F3E6EDACF3A9D68E6CD4E4E6A5C3" />'; const html = rawHtml.includes("google-site-verification") ? rawHtml : rawHtml.replace("</head>", seoVerificationMeta + "</head>");
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate" } });
}
