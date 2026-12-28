let currentFilter='all';let currentGenre='all';const genreLabels={Action:['アクション','Action'],Card:['カード','Card'],Puzzle:['パズル','Puzzle'],Simulation:['シミュレーション','Simulation'],Casual:['カジュアル','Casual'],Retro:['レトロ','Retro'],Lifestyle:['ライフスタイル','Lifestyle'],Learning:['学習','Learning']};function renderCatalog(){const grid=document.getElementById('catalogGrid');if(!grid)return;let lang=document.documentElement.lang==='en'?'en':'ja';grid.replaceChildren();catalogItems.filter(item=>(currentFilter==='all'||item.type===currentFilter)&&(currentGenre==='all'||(item.genres||[item.genre]).some(g=>g.toLowerCase()===currentGenre))).forEach(item=>{const article=document.createElement('article');article.className='catalog-card';const media=document.createElement('div');media.className='catalog-card-media'+(item.image?'':' placeholder');if(item.image){const img=document.createElement('img');img.src='assets/'+item.image;img.alt=item.name+' screenshot';img.loading='lazy';media.append(img);const videoId=getCatalogYoutubeId(item);if(videoId){const play=document.createElement('button');play.type='button';play.className='catalog-video-play';play.setAttribute('aria-label',lang==='ja'?item.name+'の動画を再生': 'Play video for '+item.name);play.innerHTML='<span aria-hidden="true">▶</span>';play.addEventListener('click',()=>openCatalogVideo(videoId,item.name));media.append(play)}}else{const s=document.createElement('span');s.className='placeholder-symbol';s.textContent=item.symbol;media.append(s)}const body=document.createElement('div');body.className='catalog-card-body';const h=document.createElement('h2');h.textContent=item.name;const tags=document.createElement('div');tags.className='catalog-tags';const tag=document.createElement('span');tag.className='catalog-tag';tag.textContent=item.type==='game'?(lang==='ja'?'ゲーム':'Game'):(lang==='ja'?'アプリ':'App');tags.append(tag);if(item.type==='game'){(item.genres||[item.genre]).forEach(g=>{const genre=document.createElement('span');genre.className='catalog-tag secondary';genre.textContent=genreLabels[g]?.[lang==='ja'?0:1]||g;tags.append(genre)})}tags.append(createCatalogLanguageLabel(item,lang));const desc=document.createElement('p');desc.className='catalog-desc';desc.textContent=item[lang];const actions=document.createElement('div');actions.className='store-actions';window.renderStoreBadges(actions,item);body.append(h,tags,desc,actions);appendCatalogMediaCoverage(body,item,lang);article.append(media,body);grid.append(article)});const other=document.createElement('article');other.className='catalog-card catalog-other';const otherMedia=document.createElement('div');otherMedia.className='catalog-other-media';const otherImg=document.createElement('img');otherImg.src='assets/other-works.webp';otherImg.alt='';otherImg.loading='lazy';otherImg.decoding='async';otherMedia.append(otherImg);const otherBody=document.createElement('div');otherBody.className='catalog-card-body';const otherTitle=document.createElement('h2');otherTitle.textContent=lang==='ja'?'その他の作品':'Other Games & Apps';const otherDesc=document.createElement('p');otherDesc.className='catalog-desc';otherDesc.textContent=lang==='ja'?'ここに掲載していないゲームやアプリも公開しています。':'Discover more games and apps not listed here.';const otherLinks=document.createElement('div');otherLinks.className='other-links';const gp=document.createElement('a');gp.href='https://play.google.com/store/apps/dev?id=9195168978619841710&hl=ja';gp.target='_blank';gp.rel='noopener noreferrer';gp.textContent='Google Play ↗';const ap=document.createElement('a');ap.href=lang==='ja'?'https://apps.apple.com/jp/developer/koichi-iwasaki/id1308795626':'https://apps.apple.com/us/developer/koichi-iwasaki/id1308795626';ap.target='_blank';ap.rel='noopener noreferrer';ap.textContent='App Store ↗';otherLinks.append(gp,ap);otherBody.append(otherTitle,otherDesc,otherLinks);other.append(otherMedia,otherBody);grid.append(other)}document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{currentFilter=button.dataset.filter;currentGenre='all';document.querySelectorAll('[data-genre]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.genre==='all')));document.getElementById('genreControls')?.classList.toggle('is-hidden',currentFilter==='app');document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderCatalog()}));document.querySelectorAll('[data-genre]').forEach(button=>button.addEventListener('click',()=>{currentGenre=button.dataset.genre;document.querySelectorAll('[data-genre]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderCatalog()}));window.renderCatalog=renderCatalog;renderCatalog();
// YouTube URLs are configured in catalog-videos.js; no video button is shown until a URL is set.
function getCatalogYoutubeId(item){
  const url=(window.catalogVideoUrls||{})[item.name];
  if(!url || typeof url!=='string')return null;
  try {
    const u=new URL(url);let id=null;
    if(u.hostname==='youtu.be')id=u.pathname.split('/')[1];
    else if(['youtube.com','www.youtube.com','m.youtube.com','youtube-nocookie.com','www.youtube-nocookie.com'].includes(u.hostname)){
      if(u.pathname==='/watch')id=u.searchParams.get('v');
      else if(/^\/(shorts|embed|live)\//.test(u.pathname))id=u.pathname.split('/')[2];
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(id||'')?id:null;
  }catch(e){return null}
}
function closeCatalogVideo(){
  const modal=document.getElementById('catalogVideoModal');if(!modal)return;
  modal.remove();document.body.classList.remove('catalog-video-open');
  if(window.catalogVideoPreviousFocus?.isConnected)window.catalogVideoPreviousFocus.focus();
  window.catalogVideoPreviousFocus=null;
}
function openCatalogVideo(id,name){
  closeCatalogVideo();window.catalogVideoPreviousFocus=document.activeElement;
  const lang=document.documentElement.lang==='en'?'en':'ja';
  const modal=document.createElement('div');modal.id='catalogVideoModal';modal.className='catalog-video-modal';
  modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label',lang==='ja'?name+'の動画':name+' video');
  const panel=document.createElement('div');panel.className='catalog-video-panel';
  const header=document.createElement('div');header.className='catalog-video-header';
  const title=document.createElement('strong');title.textContent=name;
  const close=document.createElement('button');close.type='button';close.className='catalog-video-close';close.textContent='×';close.setAttribute('aria-label',lang==='ja'?'閉じる':'Close');close.addEventListener('click',closeCatalogVideo);
  header.append(title,close);
  const frame=document.createElement('iframe');frame.className='catalog-video-frame';frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';frame.title=name+' - YouTube';frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';
  const link=document.createElement('a');link.className='catalog-video-youtube';link.href='https://www.youtube.com/watch?v='+id;link.target='_blank';link.rel='noopener noreferrer';link.textContent=lang==='ja'?'YouTubeで見る ↗':'Watch on YouTube ↗';
  panel.append(header,frame,link);modal.append(panel);modal.addEventListener('click',e=>{if(e.target===modal)closeCatalogVideo()});
  document.body.append(modal);document.body.classList.add('catalog-video-open');close.focus();
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('catalogVideoModal'))closeCatalogVideo();if(e.key==='Tab'){const modal=document.getElementById('catalogVideoModal');if(!modal)return;const focusable=[...modal.querySelectorAll('button,a')];if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});

// Show third-party articles only for titles with registered media coverage.
function appendCatalogMediaCoverage(body,item,lang){
  if(!Array.isArray(item.mediaCoverage)||!item.mediaCoverage.length)return;
  const coverage=document.createElement('div');
  coverage.className='catalog-media-coverage';
  const label=document.createElement('span');
  label.textContent=lang==='ja'?'メディア掲載：':'Media Coverage: ';
  coverage.append(label);
  item.mediaCoverage.forEach((entry,index)=>{
    if(index)coverage.append(document.createTextNode(' / '));
    const link=document.createElement('a');
    link.href=entry.url;
    link.target='_blank';
    link.rel='noopener noreferrer';
    link.textContent=(lang==='ja'?entry.ja:entry.en+' (JP)')+' ↗';
    coverage.append(link);
  });
  body.append(coverage);
}
