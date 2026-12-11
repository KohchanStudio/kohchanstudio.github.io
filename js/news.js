(function(){
 const escapeHTML = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function renderNews(){
  const lang=document.documentElement.lang==='en'?'en':'ja';
  const items=[...(window.KOCHAN_NEWS||[])].sort((a,b)=>b.date.localeCompare(a.date));
  for(const [id,limit] of [['news-latest',3],['news-all',Infinity]]){
   const target=document.getElementById(id);if(!target)continue;
   target.innerHTML=items.slice(0,limit).map(item=>{
    const date=escapeHTML(item.date.replace(/-/g,'.'));
    const link=item.url?`<a class="news-item-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.linkLabel?.[lang]|| (lang==='ja'?'詳しく見る ↗':'Read More ↗'))}</a>`:'';
    return `<article class="news-item"><div class="news-meta"><time datetime="${escapeHTML(item.date)}">${date}</time><span class="news-category">${escapeHTML(item.category[lang])}</span></div><div class="news-content"><h3>${escapeHTML(item.title[lang])}</h3><p>${escapeHTML(item.description[lang])}</p>${link}</div></article>`;
   }).join('');
  }
 }
 window.addEventListener('kochan-lang-change',renderNews);renderNews();
})();
