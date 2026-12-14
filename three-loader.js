/* three.js loader — local copy first, then a chain of CDN hosts.
   The single unpkg import that was here is blocked on some Egyptian ISPs. */
const LOCAL = './three.module.min.js';
const CDNS = [
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.module.min.js',
  'https://unpkg.com/three@0.160.0/build/three.module.min.js',
  'https://fastly.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js',
  'https://cdn.statically.io/gh/mrdoob/three.js/r160/build/three.module.min.js',
  'https://esm.sh/three@0.160.0'
];

async function tryImport(url) {
  try {
    const m = await import(url);
    return (m && m.WebGLRenderer) ? m : null;
  } catch (e) { return null; }
}

let THREE = await tryImport(LOCAL);
for (let i = 0; !THREE && i < CDNS.length; i++) THREE = await tryImport(CDNS[i]);

if (!THREE) {
  try {
    const d = document.createElement('div');
    d.setAttribute('dir', 'rtl');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:16px;z-index:99;background:#16243a;color:#eaf3ff;border-radius:14px;padding:14px;font:14px/1.6 "SF Arabic",Tahoma,sans-serif;box-shadow:0 8px 24px #0008';
    d.innerHTML = 'مش قادر أحمّل ملفات الرسم دلوقتي. اتأكد من النت وجرب تاني.<br><button style="margin-top:10px;padding:8px 14px;border:0;border-radius:10px;background:#38a6f5;color:#06121f;font-weight:700;font-family:inherit">جرب تاني</button>';
    d.querySelector('button').onclick = function () { location.reload(); };
    document.body.appendChild(d);
  } catch (e) {}
  throw new Error('three.js failed to load');
}

export default THREE;
