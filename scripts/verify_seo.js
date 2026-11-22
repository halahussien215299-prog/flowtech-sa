const fs = require('fs');
const path = require('path');

const baseDir = path.join(process.cwd(), '.next', 'server', 'app');
const pages = [
  'index.html',
  'about.html',
  'services.html',
  'projects.html',
  'sectors.html',
  'how-we-work.html',
  'contact.html',
];

console.log('--- SEO & INDEXING VERIFICATION ---');
let allPassed = true;

pages.forEach((p) => {
  const filePath = path.join(baseDir, p);
  if (!fs.existsSync(filePath)) {
    console.log(`❌ Page missing: ${p}`);
    allPassed = false;
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');

  const titleMatch = content.match(/<title>([^<]+)<\/title>/);
  const canonMatch = content.match(/<link rel="canonical" href="([^"]+)"/);
  const jsonLdMatches = content.match(/<script type="application\/ld\+json">/g) || [];
  const robotsMatch = content.match(/<meta name="robots" content="([^"]+)"/);
  const googlebotMatch = content.match(/<meta name="googlebot" content="([^"]+)"/);

  console.log(`\n📄 [${p}]`);
  console.log(`   Title:     ${titleMatch ? titleMatch[1] : '❌ MISSING'}`);
  console.log(`   Canonical: ${canonMatch ? canonMatch[1] : '❌ MISSING'}`);
  console.log(`   Robots:    ${robotsMatch ? robotsMatch[1] : '❌ MISSING'}`);
  console.log(`   Googlebot: ${googlebotMatch ? googlebotMatch[1] : '❌ MISSING'}`);
  console.log(`   JSON-LD:   ${jsonLdMatches.length} block(s)`);

  if (!canonMatch || !titleMatch || !robotsMatch || jsonLdMatches.length === 0) {
    allPassed = false;
  }
});

// Check robots.txt and sitemap.xml
const robotsFile = path.join(baseDir, 'robots.txt.body');
const sitemapFile = path.join(baseDir, 'sitemap.xml.body');

console.log('\n--- ROBOTS.TXT CHECK ---');
if (fs.existsSync(robotsFile)) {
  console.log('✅ robots.txt generated:');
  console.log(fs.readFileSync(robotsFile, 'utf8'));
} else {
  console.log('❌ robots.txt missing');
  allPassed = false;
}

console.log('\n--- SITEMAP.XML CHECK ---');
if (fs.existsSync(sitemapFile)) {
  console.log('✅ sitemap.xml generated:');
  console.log(fs.readFileSync(sitemapFile, 'utf8'));
} else {
  console.log('❌ sitemap.xml missing');
  allPassed = false;
}

if (allPassed) {
  console.log('\n🎉 ALL SEO & INDEXING CHECKS PASSED PERFECTLY!');
} else {
  console.log('\n⚠️ SOME CHECKS FAILED');
}
