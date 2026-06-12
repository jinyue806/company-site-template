#!/usr/bin/env node
/**
 * render.js — 静态页面一键预览截图
 *
 * 用法:
 *   node render.js          → preview.png（视口截图）
 *   node render.js --full   → preview-full.png（全页长图）
 *
 * 工作流:
 *   修改 index.html / styles.css → node render.js → 立刻看效果
 *
 * 首次运行自动安装 Playwright，无需手动配置。
 */

// —— 关键：UNC 路径下 Node.js 会崩溃，立即切到本地临时目录 ——
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');

const LOCAL_TMP = path.join(os.tmpdir(), 'render-tmp-' + Date.now());
fs.mkdirSync(LOCAL_TMP, { recursive: true });
process.chdir(LOCAL_TMP);

// —— 恢复：记住原始工作目录（UNC 路径），用来定位 HTML 文件 ——
const CWD = process.argv[1] ? path.dirname(process.argv[1]) : process.cwd();
const HTML_FILE = process.argv.find(a => a.endsWith('.html') && !a.endsWith('render.js')) || 'index.html';
const IS_FULL = process.argv.includes('--full');
const OUTPUT = path.resolve(IS_FULL ? 'preview-full.png' : 'preview.png');

// —— Playwright 装在用户主目录，避免污染项目 ——
const PW_DIR = path.join(os.homedir(), '.webcap', 'node_modules');

function ensurePlaywright() {
  try {
    process.env.NODE_PATH = PW_DIR;
    return require(path.join(PW_DIR, 'playwright'));
  } catch {
    console.log('  📦 首次运行，安装 Playwright...');
    const dir = path.join(os.homedir(), '.webcap');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    execSync('npm init -y', { cwd: dir, stdio: 'pipe', env: { ...process.env, PATH: process.env.PATH } });
    execSync('npm install playwright', { cwd: dir, stdio: 'pipe', env: { ...process.env, PATH: process.env.PATH } });
    execSync('npx playwright install chromium', { cwd: dir, stdio: 'pipe', env: { ...process.env, PATH: process.env.PATH } });
    process.env.NODE_PATH = PW_DIR;
    return require(path.join(PW_DIR, 'playwright'));
  }
}

// —— 本地文件服务器 ——
function startServer(filePath) {
  return new Promise((resolve, reject) => {
    // filePath 可能含特殊字符（如 @），用 resolve 展开
    const dir = path.dirname(path.resolve(filePath));
    const file = path.basename(filePath);
    const port = 5000 + Math.floor(Math.random() * 4000);
    const srv = http.createServer((req, res) => {
      const p = req.url === '/' ? '/' + file : req.url;
      const fp = path.join(dir, p.replace(/\\/g, '/').split('/').join(path.sep));
      try {
        if (fs.statSync(fp).isFile()) {
          const mime = {
            '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript',
            '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
            '.webp': 'image/webp', '.json': 'application/json',
          };
          res.writeHead(200, { 'Content-Type': mime[path.extname(fp).toLowerCase()] || '' });
          fs.createReadStream(fp).pipe(res);
        } else { res.writeHead(404); res.end(''); }
      } catch { res.writeHead(404); res.end(''); }
    });
    srv.listen(port, '127.0.0.1', () => resolve([srv, `http://127.0.0.1:${port}/${file}`]));
    srv.on('error', reject);
  });
}

(async () => {
  const htmlPath = path.resolve(CWD, HTML_FILE);
  if (!fs.existsSync(htmlPath)) {
    console.error(`  ❌ 未找到 ${htmlPath}`);
    process.exit(1);
  }

  const [server, url] = await startServer(htmlPath);
  const { chromium } = ensurePlaywright();

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(500);

  await page.screenshot({ path: OUTPUT, fullPage: IS_FULL });

  const dims = IS_FULL
    ? await page.evaluate(() => ({
        w: document.documentElement.scrollWidth,
        h: document.documentElement.scrollHeight,
      }))
    : { w: 1920, h: 1080 };

  await browser.close();
  server.close();

  console.log(`  ✅ ${OUTPUT}  (${dims.w}×${dims.h})`);

  // 清理临时目录
  fs.rmSync(LOCAL_TMP, { recursive: true, force: true });
})();