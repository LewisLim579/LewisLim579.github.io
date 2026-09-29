// Offline build audit. Run after npm run build. No network requests or private-source dependency.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve('dist');
const study = path.join(root, 'aws-ai-study');
const walk = p => fs.readdirSync(p, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(p, e.name)) : [path.join(p, e.name)]);
const files = walk(study);
const htmlFiles = files.filter(f => f.endsWith('.html'));
const decode = s => decodeURIComponent(s.replaceAll('&amp;', '&').replaceAll('&#x26;', '&'));
const cache = new Map();
function ids(file) {
  if (!cache.has(file)) {
    const content = fs.readFileSync(file, 'utf8');
    cache.set(file, [...content.matchAll(/\bid="([^"]*)"/g)].map(m => decode(m[1])));
  }
  return cache.get(file);
}
const failures = []; let checkedLinks = 0; let checkedAnchors = 0;
function checkLink(href, source) {
  if (/^(?:https?:|mailto:|tel:)/i.test(href)) return;
  const sourceUrl = '/' + path.relative(root, source).replaceAll('\\', '/').replace(/index\.html$/, '');
  const u = new URL(href, 'https://local.test' + sourceUrl);
  let file = path.join(root, decode(u.pathname));
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file) && !path.extname(file)) file = path.join(file, 'index.html');
  checkedLinks++;
  if (!fs.existsSync(file)) { failures.push({ source: sourceUrl, href, error: 'missing-file' }); return; }
  if (u.hash && file.endsWith('.html')) {
    checkedAnchors++;
    if (!ids(file).includes(decode(u.hash.slice(1)))) failures.push({ source: sourceUrl, href, error: 'missing-anchor' });
  }
}
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const list = ids(file);
  if (new Set(list).size !== list.length) failures.push({ source: path.relative(root, file), error: 'duplicate-id', ids: list.filter((s, i) => list.indexOf(s) !== i) });
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) checkLink(decode(match[1]), file);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, 'One h1: ' + file);
}
const index = JSON.parse(fs.readFileSync(path.join(study, 'search-index.json'), 'utf8'));
for (const entry of index) checkLink(entry.href, path.join(study, 'index.html'));
const catalog = JSON.parse(fs.readFileSync('src/data/aws-ai-study/catalog.json', 'utf8'));
assert.equal(catalog.length, 96); assert.equal(catalog.filter(n => n.kind === 'supplement').length, 80);
assert.equal(htmlFiles.length, catalog.length + 5, '96 learning lessons, four guides including learning map, and hub'); assert.ok(index.length > 400);
assert.ok(fs.existsSync(path.join(study, 'glossary', 'index.html')), 'Bilingual glossary is built');
for (const query of ['RAG', '정밀도', '멱등성', '프롬프트', 'TTL', 'Comprehend']) {
  assert.ok(index.some(e => (e.title + e.section + e.text).toLowerCase().includes(query.toLowerCase())), 'Search corpus: ' + query);
}
const deep = fs.readFileSync('src/data/aws-ai-study/notes/aip-technologies.md', 'utf8');
assert.equal(new Set([...deep.matchAll(/^\|\s*(\d\.\d\.\d+)\s*\|/gm)].map(m => m[1])).size, 98, '98 technology requirements');
const denied = [
  /[A-Z]:\\(?:Users|Windows)\\/i, /\.openclaw/i, /\b(?:targetId|sessionKey|sessionId|browserRef|frameId)\b/i,
  /\bAKIA[A-Z0-9]{16}\b/, /-----BEGIN[^\n]*PRIVATE KEY/, /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i,
  /https?:\/\/[^\s"<>]*(?:[?&](?:token|code|state|session|auth|signature|credential)=)/i,
  /(?:web_fetch|sessions_spawn|browser owner|feedback-unread|rawfull|rawmissing)/i,
];
let scanned = 0;
const publicSourceUrls = new Set();
const officialHosts = new Set(['docs.aws.amazon.com', 'aws.amazon.com', 'skillbuilder.aws', 'explore.skillbuilder.aws']);
for (const file of walk('src/data/aws-ai-study/notes')) {
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(/https?:\/\/[^\s<>\[\]()|`]+/g)) {
    const u = new URL(match[0]);
    if (!officialHosts.has(u.hostname) || u.protocol !== 'https:' || u.username || u.password || u.search || /\/(?:login|signin|auth|oauth|callback|session)(?:\/|$)/i.test(u.pathname)) failures.push({ source: file, error: 'unsafe-source-url' });
    publicSourceUrls.add(u.href);
  }
}
const references = fs.readFileSync('src/data/aws-ai-study/notes/references.md', 'utf8');
assert.equal((references.match(/AWS Skill Builder · 영역/g) || []).length, 10, 'Ten public course references');
assert.equal((references.match(/AWS 공식 시험 가이드 · 영역/g) || []).length, 10, 'Ten domain guide references');
// Scope privacy scanning to NEW AWS content; existing blog's public author/footer is unchanged.
for (const file of [...walk('src/data/aws-ai-study'), path.join(study, 'search-index.json')]) {
  const text = fs.readFileSync(file, 'utf8'); scanned++;
  for (const pattern of denied) if (pattern.test(text)) failures.push({ source: file.replaceAll('\\', '/'), error: 'privacy-pattern', pattern: String(pattern) });
}
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const article = html.match(/<article[^>]*>([\s\S]*?)<\/article>/)?.[1] || '';
  for (const pattern of denied) if (pattern.test(article)) failures.push({ source: path.relative(root, file), error: 'rendered-privacy-pattern', pattern: String(pattern) });
}
// Learner-visible identifiers are tested separately from stable route/DOM/progress keys.
// Exclusions: href/src/id/data-* attributes, scripts/styles, catalog slug and search href/exam/kind.
// Real exam codes, official task/skill numbers and documented API identifiers remain valid.
const visibleId = /\b(?:SUP(?:[- ](?:COMMON|AIF|AIP|D\d))?[- ]?\d*|COMMON[- ]?\d+|GUIDE(?:[- ](?:AIF|AIP|COMMON)(?:[- ][A-Z0-9]+)*|[- ]?\d+)|RIGHTS(?:[- ]?[A-Z0-9]+)*|[VTLQ]\d{3}|G\d{2})\b/i;
// Ordinary English in technical terms is not an internal management identifier.
for (const text of ['longest common subsequence', 'common input', 'exam guide', 'management guide', 'a guide to inference']) assert.ok(!visibleId.test(text), 'Allow ordinary technical English: ' + text);
for (const text of ['COMMON-038', 'COMMON 038', 'GUIDE-AIF-C01', 'GUIDE AIP-C01', 'GUIDE-001', 'SUP-AIF-D1-002', 'SUP-COMMON-038', 'V001', 'G01']) assert.ok(visibleId.test(text), 'Still reject internal identifiers: ' + text);
const visibleText = html => html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '').replace(/<[^>]*>/g, ' ').replace(/&(?:nbsp|#160);/g, ' ');
let visibleScans = 0;
for (const file of htmlFiles) {
  const text = visibleText(fs.readFileSync(file, 'utf8')); visibleScans++;
  const articleText = visibleText(fs.readFileSync(file, 'utf8').match(/<article[^>]*>([\s\S]*?)<\/article>/)?.[1] || '');
  assert.ok(!/\*\*|\]\(/.test(articleText), 'No broken Markdown in rendered prose: ' + file);
  assert.ok(!/SageMaker\s+인공 지능|Augmented\s+인공 지능|누구인가\(authorization|자동 추론\(inference/.test(articleText), 'Context-sensitive names and meanings: ' + file);
  const match = text.match(visibleId);
  if (match) failures.push({ source: path.relative(root, file), error: 'learner-visible-id', match: match[0] });
  if (/자료 열람[가를]|예제 구현의(?:은|는|가|를)|T\/V\s+full|읽기\s*(?:상태|실적)|권리\s*판정/.test(text)) failures.push({ source: path.relative(root,file), error: 'operational-prose' });
}
for (const entry of index) {
  visibleScans++;
  const text = [entry.title, entry.section, entry.text, ...(entry.aliases || [])].join(' ');
  if (visibleId.test(text)) failures.push({ source: entry.href, error: 'search-visible-id' });
  assert.ok(!/\]\(|\*\*/.test(entry.section), 'Plain search heading: ' + entry.href);
}
const terms = JSON.parse(fs.readFileSync('src/data/aws-ai-study/terms.json','utf8'));
assert.ok(terms.length >= 40, 'Substantive sourced glossary');
for (const term of terms) {
  checkLink('/aws-ai-study/glossary/#' + term.id, path.join(study,'index.html'));
  assert.ok(term.ko && term.en && Array.isArray(term.aliases));
}
for (const query of ['파인튜닝', '과대적합', '정답성', 'grounding', 'faithfulness', 'Precision', 'Recall']) {
  assert.ok(index.some(e => [e.title,e.section,e.text,...(e.aliases || [])].join(' ').toLowerCase().includes(query.toLowerCase())), 'Bilingual alias search: ' + query);
}
// Semantic regression sentinels protect easily lost conditions, examples, and distinctions.
const sentinels = {
  'aif-deep-1': ['98.6%', '53.3%', 'TP/(TP+FP)', 'TP/(TP+FN)'],
  'aip-domain-1': ['MRR=(1+1/2+0)/3=0.5', '밀집', '희소', '차원'],
  'sup-aip-d1-001': ['며칠', '숫자형', 'Query', 'Scan', 'Streams', '복제'],
  'sup-aip-d2-001': ['best-effort', 'REST', '키', '몇 분'],
  'sup-aip-d2-003': ['MU', '토큰', '약정', '과금', '사용자 지정'],
  'sup-aip-d2-004': ['랙', '서버', '오사카', 'UAE', '단절'],
  'sup-aip-d3-002': ['영어·스페인어', 'US-EN', 'DetectPiiEntities', 'ContainsPiiEntities', 'ONLY_REDACTION', '100KB', '1:1'],
  'sup-common-011': ['최소', '누적', '배치', 'inputTokens', 'cacheReadInputTokens', 'cacheWriteInputTokens'],
  'sup-common-028': ['메타데이터', 'CSV', 'Lambda', '재사용'],
  'aip-domain-3': ['66.7%', '94.5%', '2.2초', '75%', '1%'],
  'coverage': ['대본 원문 파일', '감사는 아직 끝나지', '실제 클라우드 실습', '퀴즈'],
};
let semanticChecks = 0;
for (const [slug, phrases] of Object.entries(sentinels)) {
  const text = visibleText(fs.readFileSync(path.join(study,slug,'index.html'),'utf8')).replace(/\s+/g,'');
  for (const phrase of phrases) { assert.ok(text.includes(phrase.replace(/\s+/g,'')), `Preserved concept: ${slug}: ${phrase}`); semanticChecks++; }
}
// Pedagogical regression: original questions are ordinary HTML, no client dependency.
const expectedQuestions = { AIF: [3,3,4,2,2], AIP: [6,5,4,3,2] };
const answerPositions = { A:0, B:0, C:0, D:0 };
let originalQuestions = 0;
for (const [exam, counts] of Object.entries(expectedQuestions)) {
  counts.forEach((count, domain) => {
    const slug = `${exam.toLowerCase()}-domain-${domain+1}`;
    const html = fs.readFileSync(path.join(study,slug,'index.html'),'utf8');
    assert.ok(html.includes('id="self-check"'), 'Self-check anchor: '+slug);
    const blocks = [...html.matchAll(/<details>\s*<summary>정답과 선택지별 해설 보기<\/summary>([\s\S]*?)<\/details>/g)];
    assert.equal(blocks.length,count,'Questions for '+slug);
    assert.ok(html.includes('실제 기출·시험 복원 문제가 아니며 합격을 보장하지 않는다'), 'Original, unofficial labeling: '+slug);
    blocks.forEach((block,i) => {
      assert.equal((block[1].match(/<li>[ABCD] — /g)||[]).length,4,'Every distractor explained: '+slug);
      const answer = block[1].match(/정답: <strong>([ABCD])<\/strong>/);
      assert.ok(answer,'Single keyed answer: '+slug); answerPositions[answer[1]]++;
      assert.ok(ids(path.join(study,slug,'index.html')).includes(`practice-${domain+1}-${i+1}`),'Task-specific question anchor');
      assert.ok(block[1].includes('AWS 공개 시험 가이드'), 'Official conceptual basis'); originalQuestions++;
    });
  });
}
assert.equal(originalQuestions,34); assert.ok(Object.values(answerPositions).every(n=>n>=8), 'Balanced answer positions');
const mapPage = fs.readFileSync(path.join(study,'learning-map','index.html'),'utf8');
// The learner map explains scope, not the editor's historic audit-state labels.
assert.ok(mapPage.includes('14개 과업') && mapPage.includes('20개 과업') && mapPage.includes('98개 기술'), 'Official task/skill scope is explicit');
assert.ok(mapPage.includes('모든 기술을 구현하거나 모든 제품 API를 시험했다는 뜻이 아니다'), 'Design explanation is not implementation certification');
assert.ok(mapPage.includes('SDK 호출') && mapPage.includes('부하 테스트') && mapPage.includes('실습'), 'Concrete implementation limits remain');
assert.equal((mapPage.match(/>상황과 오답 해설<\/a>/g) || []).length, 34, 'Every task retains its practice destination');
for (const term of ['observability','data lineage','idempotency','authentication','authorization']) assert.ok(mapPage.includes(term), 'Contextual teaching terminology: '+term);
assert.ok(mapPage.includes('공개 샘플 문항을 읽어 문체를 대조한 것은 아니다'), 'Exact sample provenance limit');
for (const exam of ['aif','aip']) for (let d=1;d<=5;d++) {
  const link = `/aws-ai-study/${exam}-domain-${d}/#self-check`;
  assert.ok(mapPage.includes(link),'All domains accessible from learning map');
  assert.ok(fs.readFileSync(path.join(study,'index.html'),'utf8').includes(link),'All domains accessible from hub');
}
const evaluator = fs.readFileSync(path.join(study,'sup-common-038','index.html'),'utf8');
for (const concept of ['Correctness','Completeness','Faithfulness','Relevance','유해성','고정관념','정상 요청과 금지 요청']) assert.ok(evaluator.includes(concept),'Evaluation dimensions preserved: '+concept);
for (const [slug, phrase] of [['aif-domain-5','Self-trained models'],['aif-domain-2','컨텍스트 엔지니어링'],['aif-domain-3','교사 모델'],['aip-domain-1','벡터 검색을 배치할 때'],['aip-domain-3','가명화']]) assert.ok(fs.readFileSync(path.join(study,slug,'index.html'),'utf8').includes(phrase),'Weak-area teaching exists: '+slug);
const report = { originalQuestions, answerPositions, pedagogicalTasks:34, pages: htmlFiles.length, learningNotes: catalog.length, supplementaryNotes: 80, technologyRows: 98, glossaryTerms: terms.length, searchSections: index.length, checkedLinks, checkedAnchors, scannedContentFiles: scanned, visibleScans, semanticChecks, identifierExclusions: ['HTML attributes and script/style', 'catalog stable slugs', 'search href/exam/kind'], officialPublicUrls: publicSourceUrls.size, failures };
console.log(JSON.stringify(report, null, 2));
if (failures.length) process.exitCode = 1;
