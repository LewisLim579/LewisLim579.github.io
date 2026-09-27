import catalog from '../data/aws-ai-study/catalog.json';
const knownIds = new Set(catalog.map(note => note.slug));
const storageKey = 'aws-ai-study.progress.v1';
let completed = new Set<string>();
let storageAvailable = true;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) completed = new Set(saved.filter((id: unknown) => typeof id === 'string' && knownIds.has(id)));
  const probe = storageKey + '.probe'; localStorage.setItem(probe, '1'); localStorage.removeItem(probe);
} catch { storageAvailable = false; }
function renderProgress() {
  const total = Number(document.querySelector('progress')?.max || 96);
  document.querySelectorAll('[data-progress-count]').forEach(el => { el.textContent = `${completed.size} / ${total}`; });
  document.querySelectorAll('progress').forEach(el => { el.value = completed.size; });
  document.querySelectorAll<HTMLElement>('[data-complete-note]').forEach(el => {
    const done = completed.has(el.dataset.completeNote!);
    el.setAttribute('aria-pressed', String(done)); el.textContent = done ? '✓ 읽기 완료 · 표시 취소' : '읽기 완료로 표시';
  });
  document.querySelectorAll<HTMLElement>('[data-note-card]').forEach(el => {
    const done = completed.has(el.dataset.noteCard!); el.classList.toggle('is-complete', done);
    const status = el.querySelector('[data-card-status]'); if (status) status.textContent = done ? '✓ 완료' : '→';
  });
  document.querySelectorAll('[data-storage-status]').forEach(el => { el.textContent = storageAvailable ? '' : '저장이 차단되어 현재 화면에서만 기록됩니다.'; });
}
function saveProgress() {
  if (storageAvailable) { try { localStorage.setItem(storageKey, JSON.stringify([...completed])); } catch { storageAvailable = false; } }
  renderProgress();
}
document.querySelectorAll<HTMLElement>('[data-complete-note]').forEach(el => el.addEventListener('click', () => {
  const id = el.dataset.completeNote!; completed.has(id) ? completed.delete(id) : completed.add(id); saveProgress();
}));
document.querySelectorAll('[data-reset-progress]').forEach(el => el.addEventListener('click', () => {
  if (window.confirm('이 브라우저의 AWS AI 학습 기록만 초기화할까요?')) { completed.clear(); saveProgress(); }
}));
window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  try { const ids = JSON.parse(event.newValue || '[]'); completed = new Set(Array.isArray(ids) ? ids.filter((x: unknown) => typeof x === 'string' && knownIds.has(x)) : []); renderProgress(); } catch { /* Ignore malformed cross-tab storage. */ }
});
renderProgress();
// Native details remains usable without JavaScript; only choose a compact initial mobile state.
if (window.matchMedia('(max-width: 900px)').matches) document.querySelector('.study-menu')?.removeAttribute('open');
// Give wide tables independent scrolling rather than making the entire page wider.
document.querySelectorAll('.study-prose table').forEach(table => {
  const wrap = document.createElement('div'); wrap.className = 'table-wrap'; wrap.tabIndex = 0; wrap.setAttribute('role', 'region'); wrap.setAttribute('aria-label', '가로로 스크롤할 수 있는 비교표'); table.before(wrap); wrap.append(table);
});
const form = document.querySelector<HTMLFormElement>('#study-search-form');
if (form) {
  const input = document.querySelector<HTMLInputElement>('#study-query')!;
  const filter = document.querySelector<HTMLSelectElement>('#study-filter')!;
  const status = document.querySelector('#search-status')!;
  const results = document.querySelector('#search-results')!;
  const more = document.querySelector<HTMLButtonElement>('#search-more')!;
  type Entry = { title: string; section: string; href: string; exam: string; kind: string; text: string; aliases?: string[] };
  let index: Entry[] | null = null; let loading: Promise<Entry[]> | null = null;
  let hits: Entry[] = []; let visible = 20; let version = 0;
  const normalize = (s: string) => s.normalize('NFKC').toLocaleLowerCase();
  function display() {
    results.replaceChildren();
    const tokens = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    for (const entry of hits.slice(0, visible)) {
      const li = document.createElement('li'); const a = document.createElement('a'); a.href = entry.href;
      const heading = document.createElement('strong'); heading.textContent = entry.section;
      const title = document.createElement('span'); title.className = 'result-meta'; title.textContent = `${entry.exam === 'COMMON' ? '공통' : entry.exam} · ${entry.title}`;
      const excerpt = document.createElement('p');
      const pos = normalize(entry.text).indexOf(tokens[0] || ''); const start = Math.max(0, pos - 65);
      excerpt.textContent = (start ? '…' : '') + entry.text.slice(start, start + 220) + (entry.text.length > start + 220 ? '…' : '');
      a.append(heading, title, excerpt); li.append(a); results.append(li);
    }
    more.hidden = hits.length <= visible;
    status.textContent = hits.length ? `${hits.length}개 절을 찾았습니다 · ${Math.min(visible, hits.length)}개 표시` : '검색 결과가 없습니다. 다른 표현이나 더 짧은 키워드로 찾아보세요.';
  }
  async function search() {
    const request = ++version; const query = input.value.trim(); visible = 20;
    if (!query) { results.replaceChildren(); more.hidden = true; status.textContent = '검색어를 입력하면 관련 문단으로 바로 이동할 수 있습니다.'; return; }
    status.textContent = '학습노트 검색 중…';
    try {
      if (!index) {
        loading ??= fetch('/aws-ai-study/search-index.json').then(r => { if (!r.ok) throw Error('index'); return r.json(); });
        index = await loading;
      }
      if (request !== version) return;
      const tokens = normalize(query).split(/\s+/).filter(Boolean);
      hits = (index || []).filter(entry => (filter.value === 'all' || entry.exam === filter.value) && tokens.every(t => normalize(entry.title + ' ' + entry.section + ' ' + entry.text + ' ' + (entry.aliases || []).join(' ')).includes(t)))
        .map(entry => ({ entry, score: tokens.reduce((score, t) => score + (normalize(entry.section).includes(t) ? 6 : 0) + (normalize(entry.title).includes(t) ? 3 : 0), 0) }))
        .sort((a, b) => b.score - a.score).map(item => item.entry);
      display();
    } catch { loading = null; if (request === version) status.textContent = '검색 자료를 불러오지 못했습니다. 다시 검색하거나 아래 목차를 이용하세요.'; }
  }
  form.addEventListener('submit', event => { event.preventDefault(); search(); });
  let debounce: ReturnType<typeof setTimeout>;
  input.addEventListener('input', () => { clearTimeout(debounce); debounce = setTimeout(search, 180); });
  filter.addEventListener('change', search);
  more.addEventListener('click', () => { visible += 20; display(); });
}
