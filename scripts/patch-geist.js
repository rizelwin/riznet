import fs from 'fs';
import path from 'path';

const dir = path.join('node_modules', 'next', 'font');
fs.mkdirSync(dir, { recursive: true });

fs.writeFileSync(path.join(dir, 'google.js'), `
const { GeistSans, GeistMono } = require('geist');
function Geist(opts) { 
  const f = GeistSans({ variable: opts?.variable || '--font-geist', ...opts });
  return { ...f, className: f.className || 'font-geist', style: { fontFamily: 'var(--font-geist)' } };
}
function Geist_Mono(opts) { 
  const f = GeistMono({ variable: opts?.variable || '--font-geist-mono', ...opts });
  return { ...f, className: f.className || 'font-geist-mono', style: { fontFamily: 'var(--font-geist-mono)' } };
}
module.exports = { Geist, Geist_Mono };
`);