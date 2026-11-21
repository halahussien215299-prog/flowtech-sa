const fs = require('fs');

function cleanDir(dir) {
  fs.readdirSync(dir).forEach(f => {
    const p = dir + '/' + f;
    if (fs.statSync(p).isDirectory()) cleanDir(p);
    else if (p.endsWith('.tsx') || p.endsWith('.ts')) {
      let c = fs.readFileSync(p, 'utf8');
      const original = c;
      c = c.replace(/\brequired=""/gi, 'required');
      c = c.replace(/\bdisabled=""/gi, 'disabled');
      c = c.replace(/\breadonly=""/gi, 'readOnly');
      c = c.replace(/\bchecked=""/gi, 'defaultChecked');
      c = c.replace(/\bselected=""/gi, '');
      if (c !== original) {
        fs.writeFileSync(p, c, 'utf8');
        console.log('Cleaned boolean attributes in ' + p);
      }
    }
  });
}

cleanDir('C:/Users/mradd/.gemini/antigravity/scratch/flowtech/src/app');
