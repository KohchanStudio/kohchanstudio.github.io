// Draw once per page load. Language changes update labels without reselecting items.
(function(){
  const grid=document.getElementById('flyerGrid');
  if(!grid||typeof catalogItems==='undefined')return;
  const candidates=catalogItems.filter(item=>item.image||item.symbol);
  // Weighted sampling without replacement. Priority works as a preference, not a guarantee.
  const ranked=candidates.map(item=>({item,key:-Math.log(Math.max(Number.MIN_VALUE,Math.random()))/(item.priority?5:1)}));
  ranked.sort((a,b)=>a.key-b.key);
  const chosen=ranked.slice(0,8).map(x=>x.item);
  const genres={Card:['カードゲーム','Card Game'],Action:['アクション','Action'],Retro:['レトロゲーム','Retro Game'],Puzzle:['パズル','Puzzle'],Casual:['カジュアル','Casual'],Simulation:['シミュレーション','Simulation'],Education:['学習','Education'],Lifestyle:['ライフスタイル','Lifestyle'],Utility:['便利ツール','Utility']};
  function label(item,lang){const g=item.genre||'';if(genres[g])return genres[g][lang==='ja'?0:1];if(/number/i.test(g))return lang==='ja'?'数字パズル':'Number Puzzle';if(/walk/i.test(g))return lang==='ja'?'お散歩アプリ':'Walking App';if(/sake/i.test(g))return lang==='ja'?'日本酒記録':'Sake Journal';return g||(item.type==='app'?(lang==='ja'?'アプリ':'App'):(lang==='ja'?'ゲーム':'Game'));}
  function render(){const lang=document.documentElement.lang==='en'?'en':'ja';grid.replaceChildren();chosen.forEach(item=>{const fig=document.createElement('figure');fig.className='flyer-card';const url=lang==='en'&&item.ios?item.ios.replace('apps.apple.com/jp/','apps.apple.com/us/'):(item.android||item.ios);const link=document.createElement(url?'a':'div');if(url){link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',item.name+' — '+label(item,lang));}link.className='flyer-card-link';const media=document.createElement('div');media.className='flyer-image';if(item.image){const img=document.createElement('img');img.src='assets/'+item.image;img.alt=item.name;img.loading='eager';media.append(img)}else{media.classList.add('placeholder');const mark=document.createElement('span');mark.textContent=item.symbol||'✦';media.append(mark)}const caption=document.createElement('figcaption');const genre=document.createElement('small');genre.className='flyer-genre';genre.textContent=label(item,lang);const title=document.createElement('strong');title.textContent=item.name;const meta=document.createElement('div');meta.className='flyer-meta';genre.title=genre.textContent;meta.append(genre,createCatalogLanguageLabel(item,lang));caption.append(meta,title);link.append(media,caption);fig.append(link);grid.append(fig)})}
  window.addEventListener('kochan-lang-change',render);render();
})();
