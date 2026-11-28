// shots.mjs — dev-only screenshot tool (not part of the entry).
// Real renders of app/ in headless Chromium, one per view.
import { execFileSync } from 'node:child_process';

const SHELL = '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1187/chrome-linux/headless_shell';
const shots = [
  ['http://localhost:8123/#/overview', 'screenshots/1-overview.jpg', 1280, 800],
  ['http://localhost:8123/#/expenses', 'screenshots/2-expenses.jpg', 1280, 800],
  ['http://localhost:8123/#/reports', 'screenshots/3-reports.jpg', 1280, 800],
  ['http://localhost:8123/#/overview', 'screenshots/4-overview-phone.jpg', 390, 844],
];

for (const [url, out, w, h] of shots) {
  execFileSync(SHELL, [
    '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    `--window-size=${w},${h}`, '--virtual-time-budget=4000',
    `--screenshot=${out}`, url,
  ], { stdio: 'inherit' });
  console.log('shot', out);
}
