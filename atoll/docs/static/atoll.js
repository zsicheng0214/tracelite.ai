'use strict';

// Sphinx indexes Chinese with Jieba but the stock browser tokenizer treats
// a whole phrase as a single term. Use the actual indexed terms as a dictionary.
if (document.documentElement.lang.startsWith('zh')) {
  Documentation.TRANSLATIONS['Search finished, found one page matching the search query.'] =
    ['找到 ${resultCount} 个相关页面。', '找到 ${resultCount} 个相关页面。'];
  window.splitQuery = query => {
    const { terms, titleterms } = Search._index;
    const words = [];
    for (const chunk of query.match(/\p{Script=Han}+|[\w]+/gu) || []) {
      if (!/\p{Script=Han}/u.test(chunk)) {
        words.push(chunk);
        continue;
      }
      for (let start = 0; start < chunk.length;) {
        let end = Math.min(chunk.length, start + 16);
        while (end > start + 1) {
          const word = chunk.slice(start, end);
          if (Object.hasOwn(terms, word) || Object.hasOwn(titleterms, word)) break;
          end--;
        }
        words.push(chunk.slice(start, end));
        start = end;
      }
    }
    return words;
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const lang = document.getElementById('language');
  if (!lang) return;
  // Sphinx may choose a translated title as its main fragment. A second
  // anchor inside the section holds the stable cross-language identifier.
  const sync = () => {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { id = ''; }
    const top = document.getElementById(id)?.closest('section');
    const target = top?.querySelector(':scope > span[id*="-part-"]') || top;
    lang.hash = target?.id.includes('-part-') ? target.id : '';
    lang.search = location.search;
  };
  sync();
  window.addEventListener('hashchange', sync);
  lang.addEventListener('click', () => {
    try { localStorage.setItem('tracelite-lang', lang.hreflang); } catch {}
  });
});
