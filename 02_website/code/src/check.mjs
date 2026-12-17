// Static checks on a built site. Browser behavior is checked separately (stage 03 contract).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function check(siteDir, outDir) {
  const html = readFileSync(join(siteDir, 'index.html'), 'utf8');
  const problems = [];
  if (/\{\{\w+\}\}/.test(html)) problems.push('a template slot was left unfilled');
  for (const [, ref] of html.matchAll(/(?:src|href|poster)="([^"#]+)"/g)) {
    if (!/^[a-z]+:/i.test(ref) && !existsSync(join(siteDir, ref))) problems.push(`missing file: ${ref}`);
  }
  if (/subscribe (&amp;|and) save|auto-?ship/i.test(html)) problems.push('subscription wording on a one-time-purchase page');

  const placeholders = [...new Set([
    ...[...html.matchAll(/\[[^\]<>]{2,80}\]/g)].map((m) => m[0]),
    ...[...html.matchAll(/data-label="([^"]+)"/g)].map((m) => `image: ${m[1]}`),
    ...(html.includes('00.00') ? ['prices ($00.00)'] : []),
  ])];
  writeFileSync(join(outDir, 'placeholders.md'), `# Placeholders left to fill\n\n${placeholders.map((p) => `- ${p.replace(/\[/g, '\\[')}`).join('\n') || 'None.'}\n`);
  writeFileSync(join(outDir, 'check.md'), problems.length ? `fail: ${problems.join('; ')}\n` : 'pass\n');
  return { problems, placeholders };
}
