const fs = require('fs');

function cleanDir(dir) {
  fs.readdirSync(dir).forEach(f => {
    const p = dir + '/' + f;
    if (fs.statSync(p).isDirectory()) cleanDir(p);
    else if (p.endsWith('.tsx') || p.endsWith('.ts')) {
      let c = fs.readFileSync(p, 'utf8');
      const original = c;
      c = c.replace(/\brows="([0-9]+)"/gi, 'rows={$1}');
      c = c.replace(/\bcols="([0-9]+)"/gi, 'cols={$1}');
      c = c.replace(/\bmaxlength="([0-9]+)"/gi, 'maxLength={$1}');
      c = c.replace(/\btabindex="([0-9]+)"/gi, 'tabIndex={$1}');
      if (c !== original) {
        fs.writeFileSync(p, c, 'utf8');
        console.log('Fixed numeric attributes in ' + p);
      }
    }
  });
}

cleanDir('C:/Users/mradd/.gemini/antigravity/scratch/flowtech/src/app');
