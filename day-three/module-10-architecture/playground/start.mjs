// From Module 10: node playground/start.mjs late-runs
// Copy the project, not the teaching notes, checks or installed dependencies.
import { copyFileSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const projects = {
  'late-runs': ['index.html', 'trunks.css', 'trunks.js', 'jquery-1.7.2.js'],
  reorder: ['reorder.asp', 'bins.csv'],
  'shelf-life': ['shelf.php', 'stock.csv'],
  'dispatch-board': [
    'index.html',
    'styles.css',
    'main.js',
    'renderer.js',
    'package.json',
    'package-lock.json',
  ],
  'visitor-book': ['server.mjs', 'visits.json'],
  'bench-list': ['REQUEST.md', 'order.csv'],
  'mileage-log': ['REQUEST.md', 'trips.csv'],
};

const name = process.argv[2];
if (!Object.hasOwn(projects, name)) {
  console.error(`Choose a project: ${Object.keys(projects).join(', ')}`);
  process.exit(1);
}

const root = join(homedir(), 'fenwick-labs');
const destination = join(root, name);
mkdirSync(root, { recursive: true });
try {
  mkdirSync(destination);
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  console.error(`${destination} already exists. Keep working there or rename it first.`);
  process.exit(1);
}
for (const file of projects[name]) {
  copyFileSync(join(import.meta.dirname, name, file), join(destination, file));
}
console.log(`Project ready: ${destination}`);
