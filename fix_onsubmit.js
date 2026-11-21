const fs = require('fs');

['src/app/(public)/page.tsx', 'src/app/(public)/sectors/page.tsx', 'src/app/(public)/services/page.tsx'].forEach(p => {
  const full = 'C:/Users/mradd/.gemini/antigravity/scratch/flowtech/' + p;
  if (fs.existsSync(full)) {
    let c = fs.readFileSync(full, 'utf8');
    c = c.replace(/onsubmit="[^"]*"/gi, 'onSubmit={(e) => e.preventDefault()}');
    fs.writeFileSync(full, c, 'utf8');
    console.log('Fixed onsubmit in ' + p);
  }
});
