// Client behavior unit tests against the actual built JS in a minimal DOM fixture.
// This is NOT a browser rendering or visual/mobile-layout test.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const key = 'aws-ai-study.progress.v1';
const bundle = fs.readdirSync('dist/_astro').find(f => f.startsWith('AwsStudyLayout.') && f.endsWith('.js'));
assert.ok(bundle, 'Built study client');
const code = fs.readFileSync('dist/_astro/' + bundle, 'utf8');
const corpus = JSON.parse(fs.readFileSync('dist/aws-ai-study/search-index.json', 'utf8'));
class Element {
  constructor(tag = 'div') { this.tagName = tag; this.children = []; this.attributes = {}; this.dataset = {}; this.handlers = {}; this.textContent = ''; this.value = ''; this.hidden = false; this.classList = { toggle() {} }; }
  addEventListener(name, cb) { (this.handlers[name] ??= []).push(cb); }
  async emit(name) { await Promise.all((this.handlers[name] || []).map(fn => fn({ preventDefault() {} }))); }
  setAttribute(k, v) { this.attributes[k] = v; }
  removeAttribute(k) { delete this.attributes[k]; }
  append(...nodes) { this.children.push(...nodes); }
  before(node) { this.beforeNode = node; }
  replaceChildren(...nodes) { this.children = nodes; }
  querySelector() { return null; }
}
const settle = () => new Promise(r => setTimeout(r, 10));
function setup({ initial = '[]', blocked = false, mobile = false, failFetch = false, confirmReset = true } = {}) {
  const store = new Map([[key, initial], ['unrelated', 'keep']]);
  const controls = Object.fromEntries(['form','input','filter','status','results','more','count','storage','reset','progress','button','button2','menu','table'].map(k => [k, new Element()]));
  controls.filter.value = 'all'; controls.progress.max = 96;
  controls.button.dataset.completeNote = 'aif-overview'; controls.button2.dataset.completeNote = 'aif-overview'; controls.menu.attributes.open = '';
  const single = { '#study-search-form':controls.form, '#study-query':controls.input, '#study-filter':controls.filter, '#search-status':controls.status, '#search-results':controls.results, '#search-more':controls.more, 'progress':controls.progress, '.study-menu':controls.menu };
  const multiple = { '[data-progress-count]':[controls.count], 'progress':[controls.progress], '[data-complete-note]':[controls.button,controls.button2], '[data-note-card]':[], '[data-storage-status]':[controls.storage], '[data-reset-progress]':[controls.reset], '.study-prose table':[controls.table] };
  let fetchCalls = 0;
  const handlers = {};
  const context = vm.createContext({ document:{ querySelector:s=>single[s] || null, querySelectorAll:s=>multiple[s] || [], createElement:t=>new Element(t) }, localStorage:{ getItem:k=>{if(blocked)throw Error('blocked');return store.get(k)||null;},setItem:(k,v)=>{if(blocked)throw Error('blocked');store.set(k,v);},removeItem:k=>store.delete(k) }, window:{matchMedia:()=>({matches:mobile}), confirm:()=>confirmReset,addEventListener:(k,fn)=>handlers[k]=fn}, setTimeout, clearTimeout, fetch:async()=>{fetchCalls++;return {ok:!failFetch,json:async()=>corpus};}, console, URL });
  vm.runInContext(code, context);
  return { controls,store,handlers,fetchCalls:()=>fetchCalls };
}
let assertions = 0;
function check(value, label) { assert.ok(value, label); assertions++; }
const first = setup();
await first.controls.button.emit('click');
check(first.controls.button.attributes['aria-pressed'] === 'true', 'Completion toggle');
check(first.controls.button2.attributes['aria-pressed'] === 'true', 'Both completion controls synchronized');
check(first.controls.count.textContent === '1 / 96', 'Count updated');
const reload = setup({initial:first.store.get(key)});
check(reload.controls.button.attributes['aria-pressed'] === 'true', 'Reload restores progress');
await reload.controls.reset.emit('click');
check(reload.controls.count.textContent === '0 / 96' && reload.store.get('unrelated') === 'keep', 'Scoped reset preserves unrelated storage');
const corrupted = setup({initial:'bad json'});
check(corrupted.controls.storage.textContent.includes('차단'), 'Invalid storage is handled');
const unknown = setup({initial:'["made-up-id","aif-overview","aif-overview",123]'});
check(unknown.controls.count.textContent === '1 / 96', 'Unknown IDs and duplicates ignored');
const blocked = setup({blocked:true,mobile:true});
await blocked.controls.button.emit('click');
check(blocked.controls.storage.textContent.includes('현재 화면'), 'Blocked storage has no-sync fallback notice');
check(blocked.controls.count.textContent === '1 / 96', 'Blocked storage uses in-memory progress');
check(!('open' in blocked.controls.menu.attributes), 'Compact initial mobile menu state');
check(blocked.controls.table.beforeNode?.attributes.role === 'region', 'Wide table gets focusable scroll region');
const search = setup();
search.controls.input.value = '정밀도'; await search.controls.form.emit('submit'); await settle();
check(search.controls.results.children.length > 0, 'Korean full-text query');
check(search.controls.results.children[0].children[0].href.includes('#'), 'Search links directly to section');
search.controls.input.value = 'RAG'; await search.controls.form.emit('submit'); await settle();
check(search.controls.results.children.length === 20 && search.controls.more.hidden === false, 'First search page bounded');
await search.controls.more.emit('click');
check(search.controls.results.children.length === 40, 'Load more results');
search.controls.filter.value = 'AIP'; await search.controls.filter.emit('change'); await settle();
check(search.controls.results.children.every(li => li.children[0].children[1].textContent.startsWith('AIP')), 'Exam filter');
search.controls.input.value = '프롬프트 캐싱'; search.controls.filter.value = 'all'; await search.controls.form.emit('submit'); await settle();
check(search.controls.results.children.length > 0, 'Multi-token Korean search');
search.controls.input.value = '<img src=x onerror=alert(1)>'; await search.controls.form.emit('submit'); await settle();
check(search.controls.results.children.length === 0 && search.controls.status.textContent.includes('없습니다'), 'Untrusted search text does not create HTML');
search.controls.input.value = ''; await search.controls.form.emit('submit'); await settle();
check(search.controls.results.children.length === 0 && search.controls.more.hidden, 'Clearing search resets results');
check(search.fetchCalls() === 1, 'Search index fetched once');
const failed = setup({failFetch:true}); failed.controls.input.value = 'RAG'; await failed.controls.form.emit('submit'); await settle();
check(failed.controls.status.textContent.includes('불러오지 못'), 'Network failure offers table of contents fallback');
const cancel = setup({ initial:'["aif-overview","sup-aif-d1-002"]', confirmReset:false });
await cancel.controls.reset.emit('click');
check(cancel.controls.count.textContent === '2 / 96', 'Cancel reset preserves existing stable lesson progress');
const bilingual = setup();
for (const query of ['파인튜닝','과대적합','Precision Recall','grounding faithfulness','옵저버빌리티','데이터 계보 추적','supervised learning','unsupervised learning','reinforcement learning']) {
  bilingual.controls.input.value = query; await bilingual.controls.form.emit('submit'); await settle();
  check(bilingual.controls.results.children.length > 0, 'Bilingual/alias client query: ' + query);
}
bilingual.controls.input.value = '정답성'; bilingual.controls.filter.value = 'COMMON'; await bilingual.controls.form.emit('submit'); await settle();
check(bilingual.controls.results.children.length > 0, 'Common glossary and source filter remains searchable');
check(bilingual.controls.results.children.every(li => li.children[0].children[1].textContent.startsWith('공통')), 'Internal COMMON filter code is not a result label');
const numeric = setup({initial:'["aif-overview","sup-common-038"]'});
check(numeric.controls.count.textContent === '2 / 96', 'Editorial titles do not invalidate old progress keys');
console.log(JSON.stringify({passed:assertions,failed:0,scope:'Built JavaScript DOM-fixture unit tests; not visual browser tests'},null,2));
