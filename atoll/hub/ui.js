'use strict';
const home=location.protocol==='file:'?'../framework/index.html':'../framework/';
const by=id=>document.getElementById(id);
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function get(k,v){try{return JSON.parse(localStorage.getItem('atoll.docs.'+k))??v}catch{return v}}
function save(k,x){try{localStorage.setItem('atoll.docs.'+k,JSON.stringify(x))}catch{}}
const all=Object.keys(DB.entries),favorites=new Set(get('favorites',[]));
let lang=siteLanguage(), dark=get('theme',false),view=get('view','grid'),version=0,page='hub',coords=[],q='',tag='all',num=1,clip=[],section='',timer=0;
const L=(a,b)=>lang?b:a, repo='https://github.com/TraceLite-AI/atoll';
const link=(path,line)=>repo+'/blob/'+DB.sha[version]+'/'+path+(line?'#L'+line:'');
const group=id=>id.split('.')[0],short=id=>id.split('.')[1];
const isDef=id=>DB.defaults[group(id)]===short(id);
const avail=id=>DB.entries[id]?.line[version]>0, total=()=>all.filter(avail).length;
const nodePath=id=>'plugin/'+id.replace('.','/');
const href=(route,v=version)=>'#/'+route+(v?'?v='+DB.sha[v].slice(0,7):'');
const ext=(url,label,classes='')=>`<a target="_blank" rel="noopener noreferrer" class="${classes}" href="${safe(url)}">${label}</a>`;
function button(icon,title,attrs='',text='',classes='square'){
 return `<button type="button" ${attrs} class="${classes}" aria-label="${safe(title)}" title="${safe(title)}">${ic(icon)}${text}</button>`
}
const kinds={
 mutator:['任务生成','Task generation','layers','teal','TaskMutator.generate_train_batch','TaskBatch'],
 judge:['判分与归因','Judging','judge','violet','Judge.score','Verdict'],
 runner:['轨迹采样','Rollouts','play','blue','RolloutRunner.run','RolloutRecord[]'],
 curator:['数据筛选','Data curation','filter','orange','TrajectoryCurator.curate','CuratedDataset'],
 trainer:['权重训练','Training','training','indigo','TrainerBackend.train','CheckpointRef'],
 gate:['评测准入','Admission','gate','green','AdmissionGate.assess','GateReport'],
 advisor:['科研决策','Research planning','idea','pink','MetaAdvisor.plan','NextGenPlan'],
 benchmark:['基准接入','Benchmarks','data','blue','BenchmarkAdapter.load_tasks','TaskSpec[]'],
 comparator:['统计比较','Comparators','compare','violet','PairedComparator.compare','ComparisonResult'],
 engine:['运行引擎','Engine','engine','teal','AtollEngine.run_generation','GateReport + NextGenPlan']
};
const groups=Object.keys(kinds),rings=groups.slice(0,7),ringN=k=>rings.indexOf(k)+1;
const keys=k=>all.filter(id=>avail(id)&&(!k||group(id)===k));
const guideTitles={
 start:['快速开始','Quickstart','start'],architecture:['七环架构','Seven rings','engine'],levels:['自主等级','Autonomy levels','chart'],
 recipes:['配置示例','Recipes','file'],custom:['自定义插件','Custom plugins','code'],caps:['长度对照','Token limits','tune'],help:['常见问题','FAQ','chat']
};
const primary=['judge.holmes_attribution','runner.branch_repair_reroll','curator.shortest_correct','mutator.failure_decomposer','trainer.lora_script','advisor.level4_scientist','gate.paired_stat','curator.repair_dehint_step','runner.chat','advisor.agentic_orchestrator','mutator.exec_code_synth','benchmark.harbor'];
const order=[...new Set([...primary,...all])];
const nicknames={'judge.holmes_attribution':'Holmes 失败归因','curator.repair_dehint_step':'去提示修复蒸馏','trainer.lora_script':'LoRA 脚本微调','gate.paired_stat':'配对统计验收','advisor.level4_scientist':'科研助手','advisor.agentic_orchestrator':'多轮工具编排','mutator.zpd_calibrated_synth':'ZPD 试做筛题','mutator.zpd_curriculum':'ZPD 难度采样','runner.harbor':'Harbor 环境执行','trainer.zenith_lora':'Zenith 集群训练','runner.branch_repair_reroll':'分支修复重试','mutator.harbor_synth':'Harbor 任务合成','mutator.exec_code_synth':'可执行代码造题','curator.overthink_cure_dpo':'截断偏好配对','curator.cot_balanced_replay':'跨代推理回放','judge.harbor_test':'验证结果判定','benchmark.envarena':'EnvArena 配对接入'};
const pict={'judge.holmes_attribution':'scope','runner.branch_repair_reroll':'branch','curator.shortest_correct':'filter','mutator.failure_decomposer':'split','advisor.level4_scientist':'lab','runner.chat':'chat','mutator.exec_code_synth':'code','mutator.zpd_curriculum':'chart','mutator.harbor_synth':'spark','trainer.command':'terminal','runner.harbor':'terminal','runner.mock':'cube','gate.paired_stat':'compare','mutator.verifiable_problem_synth':'target','curator.cot_balanced_replay':'layers','advisor.random_recipe':'tune'};
const langName=id=>!lang&&nicknames[id]||DB.entries[id].info[lang][0];
const getInfo=id=>{
 const r=DB.entries[id].info[lang].slice();
 if(!version&&id==='trainer.lora_script'){
  r[3]=[L('按脚本约定写出监督示范和偏好对。','Write demonstrations and preference pairs.'),L('多轮训练需开启 multi_turn 并使用兼容脚本。','Enable multi_turn for compatible conversation trainers.'),L('读取训练指标，验证合并模型目录。','Read metrics and check the merged checkpoint.')]
  r[5]=L('多轮任务可使用 atoll.training.lora_chat。启用自写损失时，需要脚本支持 {objective_path}，并上报损失实际启用、无回退和有效的 DPO 步骤。','Use atoll.training.lora_chat for multi-turn data. '+r[5]);
 }
 if(version===0&&id==='curator.overthink_cure_dpo')r[5]=L('这种配对可能鼓励模型更早交付。用较长预算重新检查正确率，观察收益是否保留。新版单卡人工对照使用 shortest_correct。',r[5]);
 if(id==='runner.branch_repair_reroll'&&version!==2)r[5]=L('默认只修复训练题。未显式指定判题器时，修复器跟随训练侧的归因判题器。要从中途续写，分支求解器必须恢复前缀、环境状态和剩余预算。','The wrapper follows an attribution-capable training judge unless you supply one explicitly. '+r[5]);
 return r;
};
const label=k=>kinds[k][lang], badge=k=>ringN(k)?'R'+ringN(k)+' · '+label(k):label(k);
function avatar(id,large=false){const k=group(id);return `<span class="avatar ${kinds[k][3]}${large?' big':''}">${ic(pict[id]||kinds[k][2],large?29:22)}</span>`}
function pluginLink(id){return `<a class="inline" href="${href(nodePath(id))}">${short(id)}</a>`}
function star(id){const yes=favorites.has(id);return button('star',L(yes?'取消收藏':'收藏插件',yes?'Remove saved plugin':'Save plugin')+' '+short(id),`aria-pressed="${yes}" data-star="${id}"`,'','star')}

function art(){
 // Stacked isometric plates in the shape of the Atoll mark.
 const tile='M-83 -5Q-94 1 -83 7L-11 45Q0 51 11 45L83 7Q94 1 83 -5L11 -43Q0 -49 -11 -43Z';
 const shade='M-88.5 1V13Q-89 16 -83 19L-11 57Q0 63 11 57L83 19Q88.5 16 88.5 13V1L0 45Z';
 const palette=[['#c9f7fc','#89c7fa','#3f78da','#61a7f1'],['#daffff','#67e7ed','#1195c9','#32c0dd'],['#e3fffd','#59ebd6','#0bafad','#26ceba']];
 const gradients=palette.map(([a,b,c,d],i)=>`<linearGradient id="face${i}" x1=".18" y1=".18" x2=".85" y2=".78"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><linearGradient id="edge${i}"><stop stop-color="${b}"/><stop offset=".45" stop-color="${d}"/><stop offset=".55" stop-color="${c}"/><stop offset=".96" stop-color="${d}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('');
 const stack=palette.map(([a,b,c,d],i)=>`<g transform="translate(218 ${136-i*38})">
 <path d="${shade}" fill="url(#edge${i})" stroke="${c}" stroke-width="1.1"/>
 <path d="${tile}" fill="url(#face${i})" stroke="${c}" stroke-width="1.2"/>
 <path d="${tile}" fill="none" stroke="white" stroke-width="1.4" transform="scale(.963 .946)" opacity=".81"/>
 <path d="M-86 6l75 40q11 6 22 0L86 6" fill="none" stroke="#fff" opacity=".72"/>
 ${[0,1,2].map(j=>`<path d="M${48+j*7} ${30-j*3.65}l3 -1.55" stroke="#efffff" stroke-linecap="round" stroke-width="3"/>`).join('')}
 ${i===2?`<g transform="matrix(.83 .44 -.83 .44 0 0)"><path d="M-37 0H37M0-37V37" stroke="#078e87" stroke-dasharray="1 3" opacity=".56"/><circle r="26" fill="#19bfaa" opacity=".38"/><circle r="23" fill="#0bad9f" stroke="white" stroke-width="2"/><circle r="17" stroke="#fff" stroke-width="7" fill="#13b9aa"/><circle r="8" fill="#dafff8"/></g>`:`<path d="${tile}" transform="scale(.75)" fill="${c}" opacity=".17" stroke="${c}"/>`}</g>`).join('');
 const wire=`<g stroke="currentColor" fill="none" stroke-width="1.25" stroke-linejoin="round"><path d="M4 102 72 66 110 86 155 62 M59 172 99 151 99 128 148 102 M50 29 84 47 128 24 158 40M41 98 78 118 78 138 25 166M119 198 162 175 162 145 M153 208 185 191 185 165"/><path stroke-dasharray="3 4" d="M0 40 60 72M24 188 62 168 103 190 145 168 M94 105 118 118 150 99"/></g><g fill="var(--paper)" stroke="currentColor" stroke-width="1.5"><circle cx="110" cy="86" r="3.3"/><circle cx="99" cy="151" r="3"/><circle cx="84" cy="47" r="3.4"/><circle cx="78" cy="118" r="3.4"/><circle cx="162" cy="174" r="3.2"/></g>`;
 const nodes=[[57,94,1],[117,151,.85],[341,58,.86],[373,131,.95],[150,27,.7],[305,174,.58]].map(([x,y,z],j)=>`<g transform="translate(${x} ${y}) scale(${z})" stroke="${palette[j%3][2]}" stroke-linejoin="round"><path d="m0 -10 11 6v13l-11 6-11-6V-4Z" fill="url(#edge${j%3})"/><path d="M0 15V2L-11-4L0-10 11-4 0 2" fill="url(#face${j%3})"/></g>`).join('');
 return `<svg class="art" viewBox="0 0 428 211" fill="none" aria-hidden="true"><defs>${gradients}<pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r=".9" fill="#53aeb7" opacity=".55"/></pattern><filter id="blur"><feGaussianBlur stdDeviation="8"/></filter></defs>
 <path fill="url(#dots)" d="M0 0H428V211H0Z"/><g opacity=".6">${wire}<g transform="translate(441 2) scale(-1 1)">${wire}</g></g>
 <path transform="translate(218 156)" d="${tile}" fill="#337ad2" filter="url(#blur)" opacity=".18"/>
 ${stack}${nodes}</svg>`;
}
const manual=()=>'../docs/'+(lang?'en/':'')+(location.protocol==='file:'?'index.html':'');
function header(){
 const top=[['manual','文档','Docs'],['hub','插件中心','Plugins'],['recipes','配置示例','Recipes'],['architecture','训练流程','Workflow']];
 const sel=['plugin','hub','category'].includes(page)?'hub':['recipes','architecture'].includes(page)?page:'start';
 const opts=DB.sha.map((id,i)=>`<option value="${i}" ${i===version?'selected':''}>${i===0?'main · ':''}${id.slice(0,7)} · ${all.filter(k=>DB.entries[k].line[i]).length} ${L('个插件','plugins')}</option>`).join('');
 by('bar').innerHTML=`<div class="topline">
  ${button('burger',L('菜单','Menu'),'id="burger" aria-controls="side" aria-expanded="false"')}
  <a class="brand" href="${home}" aria-label="${L('Atoll 项目主页','Atoll home')}">${logo}Atoll<span>Docs</span></a>
  <label class="version">${version?DB.sha[version].slice(0,7):'main'}${ic('down',14)}<select id="version" aria-label="${L('代码版本','Source snapshot')}">${opts}</select></label>
  <nav>${top.map(([k,cn,en])=>`<a href="${k==='manual'?manual():href(k)}" ${k===sel?'aria-current="page"':''}>${L(cn,en)}</a>`).join('')}</nav>
  <div class="actions">${button('search',L('搜索','Search'),'data-search','','square headerSearch'+(page==='hub'||page==='category'?' subdued':''))}
  ${ext('https://github.com/TraceLite-AI',ic('gh',21)+'<span>GitHub</span>','gh')}<i></i>
  ${button('globe',L('Switch to English','切换为中文'),'id="lang"',L('EN','中'),'locale')}
  ${button(dark?'light':'dark',L('切换明暗主题','Toggle light / dark'),'id="theme"')}</div>
 </div>`
}
function sidebar(){
 const selected=page==='plugin'?group(coords[1]):page==='category'?coords[1]:page;
 const item=(key,title,icon,to=key,count='')=>`<a href="${href(to)}" ${selected===key?'aria-current="page"':''}>${ic(icon,18)}<span>${title}</span>${count!==''?`<small>${count}</small>`:''}</a>`;
 const block=(cn,en,html)=>`<section><h2>${L(cn,en)}</h2>${html}</section>`;
 const guides=list=>list.map(k=>item(k,guideTitles[k][lang],guideTitles[k][2])).join('');
 const category=k=>item(k,label(k),kinds[k][2],'category/'+k,keys(k).length);
 by('side').innerHTML=`<div class="sideInner">${block('开始使用','Get started',`<a href="${manual()}">${ic('book',18)}<span>${L('使用文档','Documentation')}</span></a>`+guides(['start','architecture','levels']))}
 ${block('训练插件','Training plugins',item('hub',L('全部插件','All plugins'),'grid','hub',total())+rings.map(category).join(''))}
 ${block('基础组件','Infrastructure',groups.slice(7).map(category).join(''))}
 ${block('开发指南','Guides',guides(version?['recipes','custom','help']:['recipes','caps','custom','help']))}
 <div class="sideTail">${ext(repo,ic('gh',17)+L('atoll · 私有源码','atoll · Private repo'),'repo')}<span>v0.1.0　·　${DB.sha[version].slice(0,7)}</span></div></div>`;
 const cur=by('side').querySelector('[aria-current]');if(cur&&innerWidth>860&&cur.getBoundingClientRect().bottom>innerHeight-20)by('side').scrollTop+=cur.getBoundingClientRect().bottom-innerHeight+48;
}
function title(v){document.title=v+' · Atoll Docs'}
function hub(){
 const k=page==='category'?coords[1]:'',head=k?label(k):L('插件中心','Plugin Hub');
 title(head);
 const intro=L(`探索 Atoll 的 ${total()} 个内置插件，覆盖七个训练环节与三类基础组件。`,`Explore ${total()} built-in plugins across seven training rings and three infrastructure categories.`);
 by('app').className='catalog';
 by('app').innerHTML=`<div class="hero"><div class="heroCopy">
 ${k?crumb(L('插件中心','Plugins'),'hub',ringN(k)?'Ring '+ringN(k):k):''}
 <h1>${head}</h1><p>${k?roleNotes[k][lang]:intro}</p>
 <div class="search">${ic('search',21)}<input type="search" id="find" spellcheck="false" autocomplete="off" aria-label="${L('搜索插件','Search plugins')}" placeholder="${L('搜索插件名称、功能或参数…','Search plugins, features or parameters…')}" value="${safe(q)}"><kbd>${/Mac|iPhone/.test(navigator.platform)?'⌘':'Ctrl'} K</kbd>${button('close',L('清空','Clear'),'id="clear"')}</div>
 </div>${art()}</div>
 <div class="filters"><div id="tabs"></div><div id="view"></div></div>
 <div id="hits" class="sr" aria-live="polite"></div><div id="cards"></div><div id="pagers"></div><div class="hubFoot">${ext(link('src/atoll/registry.py'),ic('code',17)+'registry.py · '+DB.sha[version].slice(0,7))}<a href="${href('custom')}">${L('编写自定义插件','Author a plugin')}</a></div>`;
 results();
}
const match=(id,term)=>{
 const e=DB.entries[id],k=group(id);
 const keywords=id==='advisor.level4_scientist'?'gpt 6.3 astra consult_mentor search_arxiv_and_web 论文 导师':id==='judge.holmes_attribution'?'福尔摩斯 holmes repair':id==='curator.shortest_correct'?'shortest correct 长度 人工对照':id==='runner.branch_repair_reroll'?'修复 reroll retry 失败 回放':'';
 const a=[keywords,id,id.replaceAll('_',' '),e.cls,e.path,kinds[k].join(' '),badge(k),langName(id),...getInfo(id),...e.info[1].slice(0,2),...e.info[0].slice(0,2),...argsOf(id).map(x=>x[0])].join(' ').toLowerCase();
 return term.trim().toLowerCase().split(/\s+/).every(t=>a.includes(t))
};
function results(){
 const k=page==='category'?coords[1]:'';
 const eligible=order.filter(id=>avail(id)&&(!k||group(id)===k));
 const word=q.trim().toLowerCase();
 const direct=eligible.filter(id=>id===word||short(id)===word||DB.entries[id].cls.toLowerCase()===word);
 const data=direct.length?direct:eligible.filter(id=>match(id,q));
 const sets={all:data,defaults:data.filter(isDef),saved:data.filter(x=>favorites.has(x))};
 by('clear').hidden=!q;document.querySelector('.search kbd').hidden=!!q;
 by('tabs').innerHTML=[['all',L('全部','All')],['defaults',L('框架默认','Defaults')],['saved',L('已收藏','Saved')]].map(([v,s])=>`<button data-tab="${v}" aria-pressed="${tag===v}">${s} <small>${sets[v].length}</small></button>`).join('');
 by('view').innerHTML=['grid','list'].map((v,i)=>button(v,i?L('列表视图','List view'):L('网格视图','Grid view'),`aria-pressed="${view===v}" data-view="${v}"`)).join('');
 const list=sets[tag],per=12, pages=Math.max(1,Math.ceil(list.length/per));num=Math.min(num,pages);
 by('hits').textContent=L('找到 '+list.length+' 个插件',list.length+' plugins found');
 by('cards').className=view;
 by('cards').innerHTML=list.length?list.slice((num-1)*per,num*per).map(id=>{
  const k=group(id);
  return `<article class="card"><a href="${href(nodePath(id))}" aria-label="${langName(id)} · ${id}"><div class="cardHead">${avatar(id)}<div><h2>${langName(id)}</h2><code>${short(id)}</code></div></div>
  <p>${getInfo(id)[1]}</p><div class="cardBottom"><span class="badge ${kinds[k][3]}">${badge(k)}</span>${isDef(id)?`<small>${L('默认','Default')}</small>`:''}</div></a>${star(id)}</article>`;
 }).join(''):`<div class="empty">${ic(tag==='saved'?'star':'search',28)}<h2>${tag==='saved'&&!q?L('还没有收藏的插件','No saved plugins yet'):L('没有匹配的插件','No matching plugins')}</h2><p>${tag==='saved'?L('点亮插件右上角的星标，就能在这里查看。','Select a star on a plugin to keep it here.'):L('试试更短的关键词，或搜索全部环节。','Try a shorter keyword or search all categories.')}</p><button class="soft" data-all>${L('查看全部插件','Browse all plugins')}</button></div>`;
 by('pagers').innerHTML=pages===1?'':`<span>${(num-1)*per+1}–${Math.min(list.length,num*per)} / ${list.length}</span><nav aria-label="${L('页码','Pagination')}">${Array.from({length:pages},(_,i)=>`<button data-page="${i+1}" aria-current="${num===i+1?'page':'false'}">${i+1}</button>`).join('')}</nav>`;
}
