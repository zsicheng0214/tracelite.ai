'use strict';
function toast(s){
 by('toast').textContent=s;by('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>by('toast').classList.remove('show'),2200)
}
async function copy(s){
 let done=false;
 try{await navigator.clipboard.writeText(s);done=true}catch{}
 if(!done){
  let t=document.createElement('textarea');t.value=s;t.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.append(t);t.select();
  try{done=document.execCommand('copy')}catch{} t.remove()
 }
 if(done)toast(L('已复制到剪贴板','Copied to clipboard'));else prompt(L('请复制下方内容','Copy the following text'),s)
}
function menu(show){document.body.classList.toggle('open',show);by('burger').setAttribute('aria-expanded',show);by('shade').hidden=!show}
function applyTheme(){document.documentElement.dataset.theme=dark?'dark':'light';document.documentElement.lang=L('zh-CN','en')}
let stateKey='';
function keep(){
 if(page!=='hub'&&page!=='category')return;
 history.replaceState({q,tag,num,scroll:window.scrollY},'',location.href)
}
function reset(){q='';tag='all';num=1}
function jump(where,remember=true){
 if(remember)keep();history.pushState({},'',where);route()
}
function route(repainting=false){
 const original=location.hash.slice(2).split('?'), params=new URLSearchParams(original[1]||'');
 const prevScroll=window.scrollY;
 coords=(original[0]||'hub').split('/');page=coords[0];
 version=Math.max(0,DB.sha.findIndex(s=>s.slice(0,7)===params.get('v')));
 const routeID=coords.slice(1).join('.');
 if((page==='category'&&!groups.includes(routeID))||(page==='plugin'&&!avail(routeID))||(!['hub','plugin','category'].includes(page)&&!Object.hasOwn(guideTitles,page))||(page==='caps'&&version)) {
   history.replaceState({},'',href('hub'));coords=['hub'];page='hub'
 }
 if(!repainting){
  reset();
  if(history.state?.q!=null){q=history.state.q;tag=history.state.tag;num=history.state.num}
 }
 clip=[];applyTheme();header();menu(false);sidebar();
 if(['hub','category'].includes(page))hub();
 else if(page==='plugin')detail(routeID);
 else guide();
 stateKey=location.href;
 window.scrollTo(0,repainting?prevScroll:history.state?.scroll||0);
 const dest=params.get('s');
 if(!repainting&&dest&&by(dest)?.classList.contains('topic'))by(dest).scrollIntoView();
 if(!repainting)by('app').focus({preventScroll:true});highlight()
}
function focusSearch(){
 if(!by('find'))jump(href('hub'));
 menu(false);by('find').focus();by('find').select()
}
function highlight(){
 if(!by('app').classList.contains('doc'))return;
 const topics=[...document.querySelectorAll('.topic')];
 let active=topics.filter(s=>s.getBoundingClientRect().top<155).at(-1)||topics[0];
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)active=topics.at(-1);
 document.querySelectorAll('.toc [data-entry]').forEach(a=>a.classList.toggle('current',a.dataset.entry===active?.id));
}
document.addEventListener('click',e=>{
 const a=e.target.closest('button,a,#shade');if(!a)return;
 const d=a.dataset;
 if(d.entry){e.preventDefault();a.closest('details')?.removeAttribute('open');by(d.entry).scrollIntoView();const u=new URL(location.href);u.hash=href(coords.join('/'))+(version?'&':'?')+'s='+d.entry;history.replaceState({},'',u);stateKey=location.href;highlight();return}
 if(a.tagName==='A'&&a.getAttribute('href')?.startsWith('#/')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();jump(a.getAttribute('href'));return}
 if(a.id==='burger'||a.id==='shade')menu(!document.body.classList.contains('open'));
 if(a.id==='theme'){dark=!dark;save('theme',dark);applyTheme();header()}
 if(a.id==='lang'){lang=1-lang;setSiteLanguage(lang);route(true)}
 if(d.search!=null)focusSearch();
 if(d.tab){tag=d.tab;num=1;results();keep()}
 if(d.view){view=d.view;save('view',view);results()}
 if(d.page){num=Number(d.page);results();document.querySelector('.filters').scrollIntoView();keep()}
 if(a.id==='clear'){q='';by('find').value='';num=1;results();by('find').focus();keep()}
 if(d.all!=null){reset();jump(href('hub'),false)}
 if(d.star){
   const id=d.star;favorites.has(id)?favorites.delete(id):favorites.add(id);save('favorites',[...favorites]);
   if(by('cards'))results();else a.outerHTML=star(id);
   toast(favorites.has(id)?L('已加入收藏','Saved'):L('已取消收藏','Removed from saved'));
   if(e.detail===0)document.querySelector('[data-star="'+id+'"]')?.focus({preventScroll:true})
 }
 if(d.copy!=null)copy(clip[+d.copy][1]);
 if(d.link!=null)copy(location.href);
 if(d.download!=null){
  const [name,text]=DB.recipes[+d.download],url=URL.createObjectURL(new Blob([text+'\n'],{type:'application/yaml;charset=utf-8'}));
  const el=document.createElement('a');el.href=url;el.download=name.split('/').pop();el.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
 }
});
document.addEventListener('input',e=>{if(e.target.id==='find'){q=e.target.value;num=1;results();keep()}});
document.addEventListener('change',e=>{
 if(e.target.id!=='version')return;
 const v=Number(e.target.value),id=coords.slice(1).join('.');
 const missing=page==='plugin'&&!DB.entries[id].line[v]||page==='caps'&&v;
 jump(href(missing?'hub':coords.join('/'),v));
 if(missing)toast(L('该版本未包含此功能，已返回插件中心。','Unavailable in this snapshot. Showing the catalog.'))
});
document.addEventListener('keydown',e=>{
 if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&e.target.tagName!=='INPUT')){e.preventDefault();focusSearch()}
 if(e.key==='Escape'){if(document.body.classList.contains('open')){menu(false);by('burger').focus()}else if(e.target.id==='find'){by('clear').click()}}
 if(e.key==='Enter'&&e.target.id==='find')document.querySelector('#cards article a')?.click()
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('popstate',()=>route());
window.addEventListener('hashchange',()=>{if(stateKey!==location.href)route()});
window.addEventListener('resize',()=>{if(innerWidth>860)menu(false)});
route();
