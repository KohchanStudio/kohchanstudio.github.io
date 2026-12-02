// Store URLs are sourced from the user-provided spreadsheet. Missing URLs stay visible but inactive.
(function(){
 function renderStoreBadges(container,item){
   if(!container||!item)return;
   container.replaceChildren();
   const lang=document.documentElement.lang==='en'?'en':'ja';
   [['ios','App Store','assets/app-store-badge-ja.svg'],['android','Google Play','assets/google-play-badge-cropped.png']].forEach(([key,label,src])=>{
     const url=(item[key]||'').trim();
     const el=document.createElement(url?'a':'span');
     el.className='store-action badge-action'+(url?'':' disabled');
     if(url){el.href=url;el.target='_blank';el.rel='noopener noreferrer';el.setAttribute('aria-label',item.name+' — '+label);}
     else {el.title=lang==='ja'?'未配信':'Not available';el.setAttribute('aria-label',item.name+' — '+label+' ('+(lang==='ja'?'未配信':'Not available')+')');}
     const img=document.createElement('img');img.src=src;img.alt=label;img.loading='lazy';
     el.append(img);container.append(el);
   });
 }
 window.renderStoreBadges=renderStoreBadges;
 function updateFeatured(){if(typeof catalogItems==='undefined')return;document.querySelectorAll('[data-store-for]').forEach(el=>{const name=el.dataset.storeFor;const item=catalogItems.find(x=>x.name===name||x.name.startsWith(name+' - Number Puzzle'));renderStoreBadges(el,item)})}
 window.addEventListener('kochan-lang-change',updateFeatured);
 updateFeatured();
})();
