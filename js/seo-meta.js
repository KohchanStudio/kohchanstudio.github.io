// Keep page metadata in sync with the existing JP/EN language switch.
(function () {
  const isCatalog = /(?:^|\/)games-apps\.html$/.test(location.pathname);
  const copy = {
    ja: isCatalog ? {title:'ゲーム・アプリ一覧 | Ko-chan Studio',description:'Ko-chan Studioが制作したゲーム・アプリの一覧。パズル、カード、アクション、シミュレーションなどの作品をジャンル別に探せます。'} : {title:'Ko-chan Studio | 個人制作のゲーム・アプリ公式サイト',description:'Ko-chan Studioの公式サイト。HUNDRED・FOLD・BALANCEの数字パズル三部作をはじめ、酒帖、おさんぽみっけなど、個人制作のゲーム・アプリをご紹介します。'},
    en: isCatalog ? {title:'Games & Apps Catalog | Ko-chan Studio',description:'Explore indie games and apps by Ko-chan Studio, including puzzle, card, action, simulation and casual titles.'} : {title:'Ko-chan Studio | Indie Games & Apps',description:'Official Ko-chan Studio website. Discover the HUNDRED, FOLD and BALANCE number puzzle trilogy, plus more independently developed games and apps.'}
  };
  function update() {
    const lang = document.documentElement.lang === 'en' ? 'en' : 'ja';
    const data = copy[lang];
    document.title = data.title;
    for (const [selector, value] of [
      ['meta[name="description"]', data.description],
      ['meta[property="og:title"]', data.title],
      ['meta[property="og:description"]', data.description],
      ['meta[name="twitter:title"]', data.title],
      ['meta[name="twitter:description"]', data.description],
      ['meta[property="og:locale"]', lang === 'en' ? 'en_US' : 'ja_JP']
    ]) { const node = document.querySelector(selector); if (node) node.setAttribute('content', value); }
  }
  window.addEventListener('kochan-lang-change', update);
  update();
})();
