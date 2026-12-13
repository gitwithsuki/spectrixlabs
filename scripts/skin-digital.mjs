// Idempotent: remap Digital labs' own CSS variables to shared tokens + add light theme. Visual only.
import { readFileSync, writeFileSync } from 'node:fs';
const CSS = `<style id="sx-skin">
html[data-theme]{--bg:var(--sx-bg);--panel:var(--sx-bg-raised);--panel2:var(--sx-midnight-700);--text:var(--sx-heading);--muted:var(--sx-text-muted);--line:var(--sx-border);--cyan:var(--sx-track-digital)}
html[data-theme=light]{--panel2:#e2e8f0;--cyan:#0e7490;--blue:#2563eb;--purple:#7c3aed;--green:#15803d;--yellow:#a16207;--danger:#dc2626;--shadow:0 10px 28px #0f172a1a}
body{font-family:var(--sx-font-sans)}
h1,h2,h3{font-family:var(--sx-font-display)}
:where(html[data-theme=light]) body{background:var(--bg)}
:where(html[data-theme=light]) button{background:#e2e8f0}
:where(html[data-theme=light]) .stat,:where(html[data-theme=light]) .card,:where(html[data-theme=light]) .panel{background:var(--panel)}
:where(html[data-theme=light]) .iconbox,:where(html[data-theme=light]) .qoption.selected{background:#cffafe}
:where(html[data-theme=light]) input,:where(html[data-theme=light]) select,:where(html[data-theme=light]) .topic,:where(html[data-theme=light]) .qoption{background:#fff}
:where(html[data-theme=light]) .result,:where(html[data-theme=light]) .status,:where(html[data-theme=light]) .stepbox{background:#f1f5f9;border-color:var(--line)}
:where(html[data-theme=light]) .material,:where(html[data-theme=light]) .navlinks button.active,:where(html[data-theme=light]) .navlinks button:hover{background:#e2e8f0}
:where(html[data-theme=light]) .gradient{background:linear-gradient(90deg,#0b1220,var(--cyan),var(--purple));-webkit-background-clip:text;background-clip:text}
:where(html[data-theme=light]) .tt tr.on td{background:#dcfce7}
:where(html[data-theme=light]) .workspace,:where(html[data-theme=light]) .heroart{color:#eaf3ff}
</style>`;
const anchor = '<link rel="stylesheet" href="/spectrix-shell.css" data-sx-injected>';
for (const l of ['1A','1B','1C','1D','2A','2B','2C']) {
  const f = `public/digital/Digital_${l}.html`;
  let h = readFileSync(f, 'utf8'); const n = h.length;
  if (h.includes('<style id="sx-skin">')) h = h.replace(/<style id="sx-skin">[\s\S]*?<\/style>/, () => CSS);
  else {
    if (!h.includes(anchor)) throw new Error('anchor missing ' + f);
    h = h.replace(anchor, () => anchor + '\n' + CSS);
  }
  if (h.length !== n || !readFileSync(f, 'utf8').includes(CSS)) writeFileSync(f, h);
  console.log(l, 'delta', h.length - n);
}
