// Normalizes raw brand files for the web. File type comes from the bytes, not the extension:
// a supplier "png" is often really an AVIF, which some tools cannot open.
import { execFileSync, spawnSync } from 'node:child_process';
import { closeSync, mkdirSync, openSync, readSync, readdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { extname, join, parse } from 'node:path';

export function sniff(head) {
  const ascii = head.toString('latin1');
  if (ascii.startsWith('\x89PNG')) return 'png';
  if (ascii.startsWith('\xff\xd8\xff')) return 'jpg';
  if (ascii.startsWith('GIF8')) return 'gif';
  if (ascii.startsWith('RIFF') && ascii.slice(8, 12) === 'WEBP') return 'webp';
  if (ascii.slice(4, 8) === 'ftyp') return /^(avif|avis|heic|heix|mif1)/.test(ascii.slice(8, 12)) ? 'avif' : 'video';
  if (ascii.startsWith('<svg') || ascii.startsWith('<?xml')) return 'svg';
  return null;
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'file';

function probe(file) {
  const out = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file]);
  const [width, height] = out.toString().trim().split(/[,\r\n]+/).map(Number);
  return { width, height };
}

const ffmpeg = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);

// A product shot on white with wide margins renders tiny in the frame, so crop to the product plus a margin.
// Photos with a real background are never detected, because nothing in them reads as blank.
export function trimFilter(cropLog, width, height) {
  const found = [...cropLog.matchAll(/crop=(\d+):(\d+):(\d+):(\d+)/g)].pop();
  if (!found) return null;
  const [w, h, x, y] = found.slice(1).map(Number);
  if (w <= 0 || h <= 0 || (w * h) / (width * height) > 0.75) return null;
  const pad = Math.round(h * 0.04);
  const left = Math.max(0, x - pad);
  const top = Math.max(0, y - pad);
  return `crop=${Math.min(width - left, w + 2 * pad)}:${Math.min(height - top, h + 2 * pad)}:${left}:${top}`;
}

function trim(file) {
  const run = spawnSync('ffmpeg', ['-i', file, '-vf', 'negate,cropdetect=limit=0.04:round=2:skip=0', '-frames:v', '1', '-f', 'null', '-']);
  const { width, height } = probe(file);
  return trimFilter(run.stderr.toString(), width, height);
}

export function prepare(rawDir, brandDir) {
  const out = join(brandDir, 'assets');
  mkdirSync(out, { recursive: true });
  const report = [];
  const used = new Set();
  for (const entry of readdirSync(rawDir, { withFileTypes: true, recursive: true })) {
    if (!entry.isFile()) continue;
    const from = join(entry.parentPath, entry.name);
    const head = Buffer.alloc(16);
    const fd = openSync(from, 'r');
    readSync(fd, head, 0, 16, 0);
    closeSync(fd);
    const type = sniff(head);
    if (!type) continue;
    let name = slug(parse(entry.name).name);
    while (used.has(name)) name += '-2';
    used.add(name);
    const item = { source: entry.name, type, warnings: [] };
    if (extname(entry.name).slice(1).toLowerCase().replace('jpeg', 'jpg') !== type && type !== 'video') {
      item.warnings.push(`extension says ${extname(entry.name)} but the file is ${type}`);
    }
    if (type === 'svg') {
      item.file = `assets/${name}.svg`;
      copyFileSync(from, join(brandDir, item.file));
    } else if (type === 'video') {
      item.file = `assets/${name}.mp4`;
      item.poster = `assets/${name}-poster.jpg`;
      ffmpeg(['-i', from, '-an', '-vf', "scale='min(720,iw)':-2", '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '27', '-movflags', '+faststart', join(brandDir, item.file)]);
      ffmpeg(['-i', join(brandDir, item.file), '-frames:v', '1', '-q:v', '4', join(brandDir, item.poster)]);
      Object.assign(item, probe(join(brandDir, item.file)));
    } else {
      item.file = `assets/${name}.${type === 'png' || type === 'gif' ? 'png' : 'jpg'}`;
      const crop = trim(from);
      ffmpeg(['-i', from, '-frames:v', '1', '-vf', [crop, "scale='min(1600,iw)':-2"].filter(Boolean).join(','), '-q:v', '3', join(brandDir, item.file)]);
      if (crop) item.trimmed = true;
      Object.assign(item, probe(join(brandDir, item.file)));
      if (Math.max(item.width, item.height) < 800) item.warnings.push(`only ${item.width}x${item.height}px, will look soft as a hero`);
    }
    report.push(item);
  }
  writeFileSync(join(brandDir, 'assets.json'), JSON.stringify(report, null, 2) + '\n');
  return report;
}
