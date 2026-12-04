// Open the workbench in headless Edge (DevTools protocol), let a computation run, and read back the status and result.
import { spawn } from 'node:child_process';
const url = process.argv[2], wait = +(process.argv[3] ?? 60000), shot = process.argv[4];
const PORT = 9400 + Math.floor(Math.random() * 500);
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--disable-gpu', '--remote-debugging-port=' + PORT + '', '--user-data-dir=' + process.env.TEMP + '/edge-cdp-' + PORT + '', '--window-size=1500,950', url], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws; for (let i = 0; i < 40 && !ws; i++) { await sleep(500); try { const t = await (await fetch('http://127.0.0.1:' + PORT + '/json')).json(); const p = t.find((x) => x.type === 'page'); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} }
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); ws.onmessage = (e) => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
const t0 = Date.now();
while (Date.now() - t0 < wait) { await sleep(2000); const s = await ev("document.getElementById('status')?.textContent"); if (s && /^(Done|Error|Comparison done)/.test(s)) break; }
console.log('status:', await ev("document.getElementById('status').textContent"));
console.log(await ev("document.getElementById('result').innerText"));
if (process.argv[5]) console.log(await ev(process.argv[5]));
if (shot) { const r = await send('Page.captureScreenshot', { format: 'png' }); (await import('node:fs')).writeFileSync(shot, Buffer.from(r.result.data, 'base64')); }
ws.close(); edge.kill(); process.exit(0);
