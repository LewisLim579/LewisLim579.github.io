import catalog from '../data/aws-ai-study/catalog.json';
import terms from '../data/aws-ai-study/terms.json';
const imported = import.meta.glob('../data/aws-ai-study/notes/*.md', { eager: true }) as Record<string, any>;
export const base = '/aws-ai-study/';
export const domains = {
  AIF: ['AI·ML 기초', '생성형 AI 기초', '파운데이션 모델 활용', '책임 있는 AI', '보안·거버넌스'],
  AIP: ['모델·데이터·검색', '구현·통합', '안전·프라이버시', '비용·성능·관찰성', '평가·문제 해결'],
};
const sequence = ['aif-overview', 'aif-domain-1', 'aif-deep-1', 'aif-domain-2', 'aif-domain-3', 'aif-domain-4', 'aif-domain-5', 'aif-deep-2-5', 'comparison', 'aip-overview', 'aip-domain-1', 'aip-domain-2', 'aip-domain-3', 'aip-domain-4', 'aip-domain-5', 'aip-technologies'];
export const notes = Object.entries(imported).map(([path, module]) => {
  const slug = path.split('/').pop()!.replace(/\.md$/, '');
  const meta = catalog.find(d => d.slug === slug);
  return { slug, title: module.frontmatter.title as string, kind: meta?.kind ?? 'reference', exam: meta?.exam ?? 'COMMON', domain: meta?.domain ?? 0, chars: meta?.chars ?? 0, module, href: base + slug + '/' };
}).sort((a, b) => {
  const rank = (s: string) => sequence.includes(s) ? sequence.indexOf(s) : s.startsWith('sup-') ? 100 : 200;
  return rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug);
});
export const learningNotes = notes.filter(n => n.kind !== 'reference');
export const findNote = (slug: string) => notes.find(n => n.slug === slug)!;
export const kindLabel = (kind: string) => ({ overview: '학습 개요', advanced: '심화 학습', supplement: '주제별 해설', comparison: '용어·서비스 비교', reference: '안내' }[kind] ?? kind);
export function plainText(raw: string) {
  return raw.replace(/^---[\s\S]*?---\s*/, '').replace(/<[^>]*>/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/https?:\/\/\S+/g, '').replace(/[`#*|>]/g, ' ').replace(/\s+/g, ' ').trim();
}
export function searchEntries() {
  return notes.flatMap(note => {
    const raw = note.module.rawContent().replace(/^---[\s\S]*?---\s*/, '');
    const blocks = raw.split(/(?=^#{2,3} )/m);
    const headings = note.module.getHeadings();
    let headingIndex = 0;
    return blocks.map((block: string) => {
      const h = block.match(/^#{2,3} (.+)/);
      let slug = '';
      if (h) {
        while (headingIndex < headings.length) {
          const found = headings[headingIndex++];
          if (found.depth === 2 || found.depth === 3) { slug = found.slug; break; }
        }
      }
      const text = plainText(block);
      const searchable = (note.title + ' ' + text).normalize('NFKC').toLowerCase();
      const aliases = terms.filter(term => [term.ko, term.en.split(',')[0], ...term.aliases].some(label => searchable.includes(label.normalize('NFKC').toLowerCase())))
        .flatMap(term => [term.ko, term.en, ...term.aliases]);
      return { title: note.title, section: plainText(h?.[1] ?? '개요'), href: note.href + (slug ? '#' + slug : ''), exam: note.exam, kind: note.kind, text, aliases: [...new Set(aliases)] };
    }).filter((entry: any) => entry.text.length > 10);
  });
}
