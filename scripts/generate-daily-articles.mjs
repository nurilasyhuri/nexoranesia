/**
 * Answer-First SEO & GEO JSON Article Auditor (Core-Update Safe)
 * Replaces the legacy 120-file matrix spam generator for NEXORANESIA.
 *
 * Usage:
 *   node scripts/generate-daily-articles.mjs --audit
 */
import fs from 'node:fs';
import path from 'node:path';

const ARTICLES_DIR = path.resolve(process.cwd(), 'src/content/articles');
const BUYING_KW_RE = /\b(kursus|les|bootcamp|jual|jasa|vendor|pelatihan|biaya|kit|software|erp)\b/i;

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.json')).sort();
let warnings = 0;

console.log(`Auditing ${files.length} pillar articles in src/content/articles/...\n`);

for (const file of files) {
  const issues = [];
  if (/-\d+\.json$/.test(file)) {
    issues.push('numbered matrix-spam filename (-N.json)');
  }
  const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8'));
  if (!BUYING_KW_RE.test(art.title || '')) {
    issues.push('missing buying keyword in title');
  }
  if (!art.description || art.description.length < 100 || art.description.length > 160) {
    issues.push(`description length ${art.description?.length || 0} (target 120-155)`);
  }
  if (!art.quickAnswer || art.quickAnswer.length < 80) {
    issues.push('missing or thin quickAnswer (Answer-First)');
  }
  if (!art.tableRows || art.tableRows.length < 2) {
    issues.push('missing comparison table');
  }
  if (!art.faqs || art.faqs.length < 2) {
    issues.push('fewer than 2 FAQs');
  }

  if (issues.length > 0) {
    warnings += issues.length;
    console.log(`WARN ${file}:`);
    for (const issue of issues) console.log(`  - ${issue}`);
  }
}

console.log(`\nAudit complete: ${files.length} articles checked, ${warnings} warning(s).`);
if (warnings > 0) process.exitCode = 1;
