import fs from 'fs';
import path from 'path';

function walk(dir, callback) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const p = path.join(dir, file);
    if (fs.statSync(p).isDirectory()) {
      walk(p, callback);
    } else {
      callback(p);
    }
  }
}

walk('./src', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.css')) {
    let content = fs.readFileSync(filePath, 'utf8');
    const original = content;
    
    // Replace rgba(255,255,255, X) with rgba(var(--color-cinema-white-rgb), X)
    content = content.replace(/rgba\(255,255,255,/g, 'rgba(var(--color-cinema-white-rgb),');
    content = content.replace(/rgba\(255,\s*255,\s*255,/g, 'rgba(var(--color-cinema-white-rgb),');
    
    // Also handle rgb(255,255,255)
    content = content.replace(/rgb\(255,255,255\)/g, 'var(--color-cinema-white)');

    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('Updated:', filePath);
    }
  }
});
