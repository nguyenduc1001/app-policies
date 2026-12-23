// Fetches and packs the regions of regions.json whose file is not from this week, and writes transit/index.json, the list the
// app reads. One source that fails only leaves its own region as it was.
//
//   node tools/transit/regions.mjs [region id …]      (named: those, however new)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '../../transit');
const regions = JSON.parse(fs.readFileSync(path.join(here, 'regions.json')));
const only = process.argv.slice(2);
const DAY = 86_400_000;
const run = (cmd, args) => execFileSync(cmd, args, { stdio: ['ignore', 'inherit', 'inherit'] });

/** The day a file was made, from its head */
function madeOf(file) {
  const raw = zlib.gunzipSync(fs.readFileSync(file)).subarray(0, 400).toString('latin1');
  return /"made":"([\d-]+)"/.exec(raw)?.[1] ?? '';
}

let failed = 0;
for (const r of regions) {
  const file = path.join(out, `${r.id}-1.bin`);
  if (r.feeds && (only.length ? only.includes(r.id) : !fs.existsSync(file) || Date.now() - Date.parse(madeOf(file)) > 5 * DAY)) {
    const work = fs.mkdtempSync(path.join(os.tmpdir(), 'transit-'));
    try {
      for (const f of r.feeds) {
        // Made here from what the operator publishes (not GTFS): a script writes the feed's folder
        if (f.make) {
          run(process.env.PYTHON ?? 'python3', [path.join(here, f.make), path.join(work, f.id)]);
          continue;
        }
        const zip = path.join(work, `${f.id}.zip`);
        run('curl', ['-fsSL', '--retry', '3', '-m', '900', '-A', 'Mozilla/5.0 (compatible; timetable-fetch)', '-o', zip, f.url]);
        run('unzip', ['-qo', zip, '-x', 'shapes.txt', '-d', path.join(work, f.id)]);
        fs.rmSync(zip);
      }
      const made = path.join(work, 'out.bin');
      run('node', ['--max-old-space-size=6000', path.join(here, 'pack.mjs'), '--region', r.id, work, made]);
      // A source that came back half empty must not replace a good timetable
      if (fs.existsSync(file) && fs.statSync(made).size < fs.statSync(file).size * 0.6) throw new Error('much smaller than the last one');
      fs.copyFileSync(made, file);
    } catch (e) {
      failed++;
      console.error(`::warning::${r.id}: ${e.message}`);
    } finally {
      fs.rmSync(work, { recursive: true, force: true });
    }
  }
}

const list = regions
  .filter((r) => fs.existsSync(path.join(out, `${r.id}-1.bin`)))
  .map(({ id, country, tz, box, not, source, name }) => {
    const file = path.join(out, `${id}-1.bin`);
    return { id, country, tz, box, not, source, name, made: madeOf(file), kb: Math.round(fs.statSync(file).size / 1000) };
  });
fs.writeFileSync(path.join(out, 'index.json'), JSON.stringify({ version: 1, made: list.find((r) => r.id === 'kanto').made, regions: list }) + '\n');
console.log(list.map((r) => `${r.id} ${r.made} ${r.kb} KB`).join('\n'), failed ? `\n${failed} failed` : '');
