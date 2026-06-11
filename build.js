const JavaScriptObfuscator = require('javascript-obfuscator');
const fs = require('fs');
const path = require('path');

console.log('Building...');

let html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

html = html.replace(/<script>([\s\S]*?)<\/script>/, (_, code) => {
  const result = JavaScriptObfuscator.obfuscate(code, {
    compact: true,
    controlFlowFlattening: true,
    controlFlowFlatteningThreshold: 0.4,
    deadCodeInjection: false,
    stringEncryption: true,
    stringEncryptionThreshold: 0.75,
    stringArrayThreshold: 0.85,
    unicodeEscapeSequence: false,
    selfDefending: false,
    debugProtection: false,
    renameGlobals: false,
    identifierNamesGenerator: 'hexadecimal',
  });
  return `<script>${result.getObfuscatedCode()}</script>`;
});

fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), html);
console.log('Done: dist/index.html');
