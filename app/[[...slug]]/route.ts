import { readFile } from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET() {
  const rawHtml = await readFile(path.join(process.cwd(), "public", "model-index.html"), "utf8"); const seoVerificationMeta = '<meta name="google-site-verification" content="zArzE0JWz5FeBXwvE32qHZtZK0AZcm-821O12HV9cdc" /><meta name="msvalidate.01" content="311B87C5802B5944DD09EA92CDE96CDA" />'; const html = rawHtml.includes("google-site-verification") ? rawHtml : rawHtml.replace("</head>", seoVerificationMeta + "</head>");
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate" } });
}
