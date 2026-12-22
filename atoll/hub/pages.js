'use strict';
const roleNotes={
 mutator:['准备训练题，控制选题、变体生成和难度。','Choose tasks, generate variants and calibrate difficulty.'],
 judge:['从采样轨迹中判断任务是否通过，并记录失败证据。','Judge outcomes and extract evidence from attempts.'],
 runner:['让学生模型尝试任务，保留回答、工具调用与运行状态。','Collect answers, tool calls and status from student attempts.'],
 curator:['从带判定的轨迹中挑出监督示范和同题偏好对。','Build demonstrations and preference pairs from judged attempts.'],
 trainer:['将训练样本和训练配方交给后端，返回候选检查点。','Turn curated data and a training recipe into a checkpoint.'],
 gate:['对照基线评估候选模型。实验启动后，训练计划不能替换准入规则。','Compare candidates with a baseline. Training plans cannot swap the gate.'],
 advisor:['分析本轮结果，为下一代选择数据、插件与训练配方。','Review results and plan data, plugins and recipes for the next generation.'],
 benchmark:['将不同任务来源转换为统一的任务定义和数据划分。','Load tasks and split information from different data sources.'],
 comparator:['按题目或分组对齐两份结果，估计差异和不确定性。','Align scores by task or group to estimate gains and uncertainty.'],
 engine:['调度训练与验收步骤，管理每代的中间产物。','Schedule training and evaluation and track artifacts.']
};
const combinations={
 mutator:['runner.harbor','runner.chat','advisor.deficit_weighted'],runner:['judge.harbor_test','judge.forensics','curator.pass_filter'],
 judge:['runner.harbor','curator.pass_filter'],curator:['judge.harbor_test','trainer.command','trainer.lora_script'],
 trainer:['curator.pass_filter','gate.holdout'],gate:['comparator.paired_bootstrap','advisor.deficit_weighted'],
 advisor:['mutator.split_freeze','curator.pass_filter','gate.holdout'],benchmark:['runner.harbor','mutator.split_freeze'],comparator:['gate.paired_stat'],engine:['benchmark.harbor','advisor.deficit_weighted','gate.holdout'],
 'advisor.level4_scientist':['judge.failure_attribution','curator.repair_dehint_step','gate.paired_stat'],
 'judge.holmes_attribution':['runner.branch_repair_reroll','curator.repair_dehint_step','judge.harbor_test'],
 'judge.failure_attribution':['runner.branch_repair_reroll','curator.repair_dehint_step','mutator.failure_decomposer'],
 'runner.branch_repair_reroll':['judge.holmes_attribution','judge.failure_attribution','curator.repair_dehint_step'],
 'curator.repair_dehint_step':['runner.branch_repair_reroll','judge.failure_attribution','judge.holmes_attribution'],
 'curator.shortest_correct':['runner.chat','trainer.lora_script','advisor.agentic_orchestrator'],
 'runner.chat':['benchmark.qa','judge.harbor_test','curator.shortest_correct'],
 'benchmark.qa':['runner.chat','judge.harbor_test','trainer.lora_script'],
 'mutator.harbor_synth':['benchmark.harbor','runner.harbor'],
 'mutator.exec_code_synth':['mutator.zpd_calibrated_synth','judge.harbor_test'],
 'mutator.zpd_calibrated_synth':['mutator.exec_code_synth','mutator.failure_decomposer'],
 'gate.paired_stat':['comparator.paired_bootstrap','comparator.sign_test'],
 'trainer.noop':['runner.mock','gate.holdout'],
 'runner.mock':['trainer.noop','judge.harbor_test']
};
const crumb=(name,path,tail)=>`<div class="crumb"><a href="${href(path)}">${name}</a><s>/</s>${tail}</div>`;
function note(txt){return `<div class="note">${ic('info',19)}<div>${txt}</div></div>`}
function table(head,rows){return `<div class="tableWrap"><table><thead><tr>${head.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`}
function codebox(text,name='atoll.yaml',kind='yaml'){
 const i=clip.push([name,text])-1;
 const print=s=>s.split('\n').map(l=>{const v=safe(l);return kind==='yaml'?v.replace(/^(\s*)([A-Za-z_0-9]+)(:)(.*)$/,'$1<b>$2</b>$3<i>$4</i>'):v}).join('\n');
 return `<div class="codebox"><div><span>${ic(kind==='shell'?'terminal':'file',16)} ${safe(name)}</span>${button('copy',L('复制','Copy'),`data-copy="${i}"`,L('复制','Copy'),'codeButton')}</div><pre tabindex="0"><code>${print(text)}</code></pre></div>`
}
function smallPlugins(ids){return '<div class="smallList">'+ids.filter(avail).map(id=>`<a href="${href(nodePath(id))}">${avatar(id)}<span><strong>${langName(id)}</strong><code>${short(id)}</code></span></a>`).join('')+'</div>'}
const argsOf=id=>DB.entries[id].args.filter(([key])=>!version||key!=='multi_turn'&&!(id==='runner.harbor'&&['concurrency','max_error_share'].includes(key)));
function snippet(id){return DB.entries[id].yaml.replace(version?/^\s+multi_turn: false\n/m:/$^/,'')}
function renderDoc(heading,blocks,source='README.md',line=0){
 by('app').className='doc';
 const bookmarks=blocks.map(([id,name])=>`<a href="#${id}" data-entry="${id}">${name}</a>`).join('');
 by('app').innerHTML=`<article class="document">${heading}<div class="inpage"><details><summary>${L('本页目录','On this page')}</summary>${bookmarks}</details></div>${blocks.map(([id,name,body])=>`<section id="${id}" class="topic"><h2>${name}</h2>${body}</section>`).join('')}
 <footer>${ext(link(source,line),ic('gh',17)+source+(line?'#L'+line:''))}${button('link',L('复制链接','Copy link'),'data-link',L('复制链接','Copy link'),'bare')}</footer></article>
 <aside class="toc"><strong>${ic('list',17)}${L('本页目录','On this page')}</strong><div>${bookmarks}</div><section>${button('link',L('复制链接','Copy link'),'data-link',L('复制链接','Copy link'),'bare')}${ext(link(source,line),ic('code',17)+L('查看源码','View source'))}<small>${DB.sha[version].slice(0,7)}</small></section></aside>`
}
function verification(id){
 const kind=group(id),entry=DB.entries[id],test=entry.tests[version];
 const checks={
  'curator.shortest_correct':['设每题只取一条正例。同一道题有两条可用的正确回答，分别生成 180 和 620 个 token，监督样本应来自前者。评估时另行比较相同预算下的正确率和截断率。','With one positive per task, give it two eligible correct answers of 180 and 620 tokens. The 180-token answer should become the demonstration. Compare accuracy and truncation separately at matched output budgets.'],
  'judge.holmes_attribution':['对同一批轨迹启用和关闭 Holmes，核对原始得分是否一致。通过、无效和评测轨迹都不应收到问题。另用同前缀和剩余预算的配对重试，检验建议是否改善成功率。','Score the same traces with and without Holmes. Check that scores agree and no question reaches passed, invalid or evaluation attempts. Measure repair success using matched prefixes and remaining budgets.'],
  'runner.branch_repair_reroll':['准备一道全错题和一道已有成功记录的题，确认只有全错训练题触发修复。计算净收益时给普通重试分配相同预算。','Take one unsolved task and one with a successful attempt. Check that only the unsolved training task triggers repair. Give plain retries the same budget when estimating lift.'],
  'runner.mock':['固定种子重放模拟任务，确认结果可以复现。模拟通过率只用于检查执行路径，无法证明真实模型有提升。','Repeat simulated tasks under the same seed. Simulated pass rates exercise the pipeline and provide no evidence of real model gains.'],
  'trainer.noop':['检查返回的模型引用与输入是否相同。可把它作为对照，观察未更新权重时评测分数会波动多少。','Check that the model reference stays unchanged. Use this control to measure evaluation noise when weights stay fixed.'],
  benchmark:['检查任务 ID、分组和划分是否稳定。按题目来源排查训练集与留出集的重复项。','Check task IDs, group membership and split stability. Look for shared sources across training and held-out tasks.'],
  mutator:['固定输入题集和随机种子，检查新增题的来源、可验证性与去重结果，确认评测任务没有流入训练。','Fix the source tasks and seed. Check provenance, verifiability, duplicates and split isolation in the resulting tasks.'],
  runner:['在相同模型和题目上复测，逐条核对尝试次数、终止原因和无效请求，分别统计运行失败与答题失败。','Repeat the same tasks on one model. Check attempt counts, stop reasons and invalid requests. Track execution failures separately from incorrect answers.'],
  judge:['对固定轨迹重复判分，分别检查通过、失败和无效记录，并核对诊断附加信息是否影响最终判定。','Re-score fixed traces with successful, failed and invalid attempts. Check whether diagnostic metadata affects the final verdict.'],
  curator:['固定轨迹与判分结果，逐题比对保留的示范、偏好对和丢弃原因。抽样核对训练提示与评测提示是否一致。','Fix trajectories and verdicts. Compare retained demonstrations, preference pairs and drop reasons by task. Check prompt consistency with evaluation.'],
  trainer:['固定起始权重、训练数据和步数，核对实际执行的训练目标、样本计数和模型产物，并确认下游能重新加载。','Fix initial weights, data and steps. Verify the executed objective, sample counts and checkpoint. Confirm that the next stage can load it.'],
  gate:['用同一组任务分别构造持平、退化与提升的对照，核对阈值附近的验收结果和拒绝原因。','Construct tied, regressing and improving runs on matched tasks. Check admissions and rejection reasons around the configured threshold.'],
  advisor:['固定起始配置和可见报告，保存提案与实际执行计划。逐项核对越权改动、回退和额外调用消耗。','Hold the starting recipe and visible reports fixed. Compare proposals with executed plans and account for blocked changes, fallbacks and extra calls.'],
  comparator:['用已知差值的配对样本检查计算方向，再加入平局和缺失项，核对有效样本量和统计结论。','Start with pairs of known differences. Add ties and missing units, then verify the sign, effective sample size and inference.'],
  engine:['跟踪一代中的任务、轨迹、训练集、候选模型和验收结果，确认下一代使用了正确的模型与计划。','Trace tasks, rollouts, datasets, candidate weights and gate decisions through one generation. Verify the model and plan used next.']
 };
 let html=`<p>${L('实现类','Python class')}　<code>${entry.cls}</code></p><p>${(checks[id]||checks[kind])[lang]}</p>`;
 if(test){
   const [name,file,line]=test;
   html+=`<p class="minor">${L('仓库中的相关测试','Related test in this revision')}　${ext(link(file,line),safe(name),'inline')}</p>`
 }
 return html
}

function detail(id){
 const entry=DB.entries[id],k=group(id),role=kinds[k],fast=langName(id),[name,desc,inp,actions,out,tip]=getInfo(id),args=argsOf(id);
 title(fast);
 const heading=`${crumb(L('全部插件','All plugins'),'hub',`<a href="${href('category/'+k)}">${badge(k)}</a>`)}
 <div class="detailHead">${avatar(id,true)}<h1>${fast}</h1>${star(id)}</div>
 <div class="ids"><code>${short(id)}</code>${isDef(id)?`<span class="flag">${L('框架默认','Default')}</span>`:''}${k==='gate'?`<span class="flag">${L('运行时锁定','Locked at runtime')}</span>`:''}</div><p class="lead">${desc}</p>`;
 let argsTable=args.length?table([L('参数','Parameter'),L('默认值','Default'),L('说明','Meaning')],args.map(([key,val])=>['<code>'+key+'</code>','<code>'+safe(val==='required'?L('必填','required'):val)+'</code>',DB.params[key][lang]])):`<p>${L('这个实现无需额外的插件参数。','This implementation requires no extra plugin parameters.')}</p>`;
 const clause=id==='judge.holmes_attribution'?L('当智能体在同一道训练题上多次失败时，可以让 Holmes 选择一个值得调查的问题。修复器会先检查同题是否已有成功记录，只有全错题才会重试。','Holmes asks one question on matched, valid training failures. The wrapper only retries a task if none of its attempts passed.'):tip;
 const combo=(combinations[id]||combinations[k]).filter(avail);
 const suggest='<p>'+L('可继续了解这些关联插件的作用和接入条件。','Explore related plugins and their integration requirements.')+'</p>'+smallPlugins(combo);
 const notes={
 'judge.holmes_attribution':L('建议介入位置 holmes.step 从 1 开始。诊断位置 first_error_step 从 0 开始，也可能未知。观测问题与错误诊断分开保存。','holmes.step is one-based. first_error_step is zero-based and can be unknown. The proposed intervention is distinct from the diagnosis.'),
 'advisor.level4_scientist':L('示例将导师预算设为 0。启用导师前请检查可发送的训练信息。科研工具包括论文检索、基准发现和导师咨询。','This example disables mentor calls. Review the training information shared before enabling the mentor. Research tools include search, benchmark discovery and consultation.'),
 'trainer.command':L('train.py 为占位脚本。替换为你的训练入口，检查输出路径及 checkpoint.json。','Replace the placeholder train.py with your own training command, and verify its checkpoint.json.'),
 'trainer.lora_script':L('示例中的 train.py 需自行提供。脚本必须把合并模型目录写入训练指标的 merged_dir 字段。','Supply a compatible train.py. It must report the merged model directory in merged_dir.'),
 'runner.branch_repair_reroll':L('这里指定 harbor 作为基础运行器。若无 branch_solver，修复使用带反馈的重试。','This example uses harbor as the base runner. Without a branch_solver, repairs use feedback-based retries.'),
 'runner.chat':L('默认验证器读取最后一个 boxed 答案。接入自己的题库时，用模块路径指定匹配的验证函数。','The default verifier reads the final boxed answer. Set a verifier suitable for your dataset.'),
 'gate.paired_stat':L('统计比较器由 eval.comparator 单独指定，默认使用 paired_bootstrap。','Select the comparator under eval.comparator. The default is paired_bootstrap.')
 };
 const io=`<div class="io"><div><b>${L('输入','Input')}</b><p>${inp}</p></div><div><b>${L('输出','Output')} <code>${role[5]}</code></b><p>${out}</p></div></div><p class="minor">${L('调用入口','Interface')}　<code>${role[4]}</code></p>`;
 const use=`<p>${clause}</p>`+(id==='judge.holmes_attribution'?note(tip):'')+(!version&&id==='curator.shortest_correct'?`<p><a class="inline" href="${href('caps')}">${L('查看不同输出预算下的对照方法','Compare output budgets')}</a></p>`:'');
 const mechanism='<ol class="steps">'+actions.map(a=>'<li>'+a+'</li>').join('')+'</ol>';
 const cfg=`<p>${L('将以下片段合并到已有实验配置中，保留基准来源和模型设置。','Merge this fragment into an existing experiment with a benchmark source and model.')}</p>`+codebox(snippet(id),short(id)+'.yaml')+(notes[id]?note(notes[id]):'');
 const other=keys(k).filter(x=>x!==id);
 renderDoc(heading,[['when',L('适用场景','When to use'),use],['io',L('输入与输出','Inputs & outputs'),io],['how',L('工作原理','How it works'),mechanism],['config',L('配置示例','Configuration'),cfg],['options',L('主要参数','Key parameters'),argsTable],['next',L('相关插件','Related plugins'),suggest+(other.length?'<p class="minor">'+L('同类实现','More in this category')+'　'+other.map(pluginLink).join(' · ')+'</p>':'')],['impl',L('实现与验证','Implementation & checks'),verification(id)]],entry.path,entry.line[version]);
}
