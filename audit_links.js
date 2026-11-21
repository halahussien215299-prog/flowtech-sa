const fs = require('fs');

function checkDir(dir) {
  fs.readdirSync(dir).forEach(f => {
    const p = dir + '/' + f;
    if (fs.statSync(p).isDirectory()) checkDir(p);
    else if (p.endsWith('.tsx')) {
      const c = fs.readFileSync(p, 'utf8');
      const hashLinks = c.match(/href="#"/g) || [];
      if (hashLinks.length) {
        console.log(p + ' has ' + hashLinks.length + ' href="#" links');
      }
    }
  });
}
checkDir('src/app');
