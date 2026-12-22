'use strict';
const flowOrder=['mutator','runner','judge','curator','trainer','gate','advisor'];
function roleRow(k){
 return `<a href="${href('category/'+k)}"><span class="avatar ${kinds[k][3]}">${ic(kinds[k][2],22)}</span><div><strong>${badge(k)} <small>${k}</small></strong><p>${roleNotes[k][lang]}</p></div><code>${kinds[k][5]}</code></a>`
}
function guide(){
 const pageName=guideTitles[page][lang];title(pageName);
 const go=(u,a,b)=>`<a class="inline" href="${href(u)}">${L(a,b)}</a>`;
 const p=(a,b)=>'<p>'+L(a,b)+'</p>';
 const shell=c=>codebox(c,'Shell','shell');
 const add=(id,cn,en,text)=>blocks.push([id,L(cn,en),text]);
 let blocks=[],summary='',file='README.md';
 if(page==='start'){
  summary=L('从一份 Harbor 任务目录开始，检查插件、生成配置，再用模拟运行器走完一代。','Start with a Harbor task folder, inspect the plugins and run one simulated generation.');
  add('access','代码访问','Repository access',p('插件目录和配置示例可直接浏览。克隆代码、运行以下命令和查看源码链接需要 TraceLite-AI/atoll 的访问权限。','The catalog and example configurations are available here. Cloning, running these commands and following source links require access to TraceLite-AI/atoll.'));
  add('install','安装与检查','Install and inspect',p('在选定版本的 Atoll 仓库根目录运行以下命令。需要 Python 3.11 或更高版本和 uv。','Run these commands in the selected Atoll checkout with Python 3.11 or newer and uv.')+shell('uv sync --extra dev\nuv run atoll plugins')+p('插件清单还可能列出本地或第三方插件。本页只收录该提交内置的实现。','The local CLI can also list installed extensions. This catalog covers the built-ins in the selected revision.'));
  add('import','导入任务','Import tasks',p('将数据路径替换为已有的 Harbor 任务目录。在新目录里生成配置，保留已有运行记录。','Use a real Harbor task directory and a fresh output path.')+shell('uv run atoll import /path/to/harbor/tasks --runner mock --out atoll.yaml'));
  add('loop','查看第一代','Inspect generation one',shell('uv run atoll loop -c atoll.yaml --generations 1\nuv run atoll inspect -c atoll.yaml --gen 1\nuv run atoll doctor -c atoll.yaml')+note(L('mock 只模拟尝试，noop 只推进检查点记录。这里检查插件能否交接，未训练真实模型。','The mock runner simulates attempts. The noop trainer only records checkpoint lineage. Use this to check wiring, not model performance.')));
  add('more','下一步','Next steps',p('选择配置示例了解容器任务或问答训练，先核对数据、模型和运行环境。','Review datasets, models and runtime requirements in the recipes.')+go('recipes','打开配置示例','Open recipes')+' · '+go('architecture','查看七环架构','Explore the rings'));
 }else if(page==='architecture'){
  summary=L('一个训练代从 R1 准备任务开始。R3 先采样，R2 才能判分。验收报告交给 R7，形成下一代计划。','Each training generation starts with R1. R3 collects attempts before R2 scores them. R7 turns the evaluation into a new plan.');
  add('flow','训练代的执行顺序','A training generation','<div class="sequence">'+flowOrder.map(roleRow).join('')+'</div>');
  add('base','第 0 代与评测隔离','Baseline and evaluation',p('第 0 代仅登记基座检查点，可通过 diagnose_tasks 在训练题上诊断，再验收并给出首个计划。评测运行器、判题器和新题生成器独立初始化。训练侧切换插件不会替换这些实例。','Generation zero registers the base checkpoint and can collect training evidence via diagnose_tasks. Evaluation uses separate, fixed runner, judge and one-shot instances.'));
  if(version!==2)add('holmes','全错题的内部修复','Repair inside R3',p('R3 的修复器先调用训练侧归因判题器。若一道训练题没有任何成功尝试，可以带一条公开问题重试。主流程 R2 再次判分，R4 清除提示并构造训练样本。','The repair wrapper consults the training attributor for tasks without a successful attempt. R2 scores the combined batch and R4 removes feedback when preparing examples.')+smallPlugins(['runner.branch_repair_reroll','judge.holmes_attribution','curator.repair_dehint_step']));
  add('diagram','交互演示','Interactive walkthrough',p('在项目主页逐步查看七个环节的输入与输出。','Step through the seven rings on the project homepage to inspect their inputs and outputs.')+`<a class="soft" href="${home}#loop">${ic('play',18)}${L('查看训练闭环','Explore the loop')}</a>`);
  file='src/atoll/engine.py';
 }else if(page==='levels'){
  file='docs/RSI_LEVELS.md';
  summary=L('配置决定科研模型能改什么。对照实验用来判断这些改动是否有效。','The configuration limits what a scientist may change. Controlled evaluations test the outcome.');
  add('limits','学生训练的开放范围','Student autonomy',p('autonomy.max_level 接受 L0 至 L3，默认 L2。默认顾问按规则决策。','autonomy.max_level accepts L0–L3 and defaults to L2. The default advisor is rule-based.')+table([L('等级','Level'),L('可改内容','Scope'),L('验证方式','Control')],[['L0',L('固定流程','Fixed workflow'),L('人工基线','Human baseline')],['L1',L('数据生成、筛选和配额','Data generation, selection and quotas'),L('优于人工数据配方','Beat a human data recipe')],['L2',L('现有算法和训练参数','Existing methods and training settings'),L('优于固定和随机方案','Beat fixed and random recipes')],['L3',L('自行编写新损失','Author a loss'),L('核对损失哈希，再比较最佳 L2','Verify actual loss use and beat the best L2')]]));
  add('improve','L4 改进者的验证','Testing the scientist',p('atoll evolve 用科研模型自身的经验构建示范和偏好对。练习、选拔考试与独立终考应分开。要证明 L4，需用相同起点和预算，让新旧科研模型分别带全新学生，连续两步验证显著进步。','The evolve command learns from the scientist’s own experience. Keep practice, selection exams and final proof separate. L4 requires two consecutive significant gains with new students under equal conditions.')+note(L('level4_scientist 是沿用的插件名。选择它不会自动通过 L4。','The historical plugin name level4_scientist does not certify L4.')));
  add('evidence','记录决策来源','Decision provenance',p('区分选择已有插件、模型自写、人工回退和导师辅助。训练协议可以加载目标函数插件，当前内置清单没有 objective 实现。','Track selection, authorship, human fallback and mentor assistance separately. The objective group is extensible and currently has no built-in implementations.'));
 }else if(page==='recipes'){
  summary=L('从仓库示例读取的 YAML。复制或下载后，先替换本地路径和外部依赖。','YAML from the selected repository revision. Adjust paths and external dependencies before use.');
  const rows=[
   ['repair','Holmes 离线修复','Offline Holmes repair','用 mock 和 noop 检查训练端的单次修复，评测仍由独立的 harbor_test 和 mock 处理。请提供本地 Harbor 任务目录。','Test a single retry with mock and noop. Evaluation uses independent harbor_test and mock instances. Supply a Harbor task directory.',0],
   ['qa','SuperGPQA 单卡练习','Single-GPU SuperGPQA',`人工筛选对照使用 ${version?'overthink_cure_dpo':'shortest_correct'}。L1 科研模型只能改数据方案。需提供题库加载器、验证函数、模型路径和训练脚本。`,`The human control uses ${version?'overthink_cure_dpo':'shortest_correct'}. The scientist makes L1 data decisions only. Supply the dataset loader, verifier, model and training script.`,version?4:2],
   ['agent','多轮智能体训练','Multi-turn agents','Tmax 任务使用 Harbor 容器执行，开启 multi_turn 并调用仓库内的 LoRA 对话训练脚本。请先按资源条件调整并发数。','Run container tasks with Harbor and enable multi_turn for the bundled conversation trainer. Size concurrency to fit your resources.',3],
   ['generic','Harbor 通用配置','Harbor baseline','使用 terminus-2 执行任务，去除提示后交给外部训练器。命令里的 train_lora.py 需要自行提供。','Run terminus-2 and pass de-scaffolded examples to an external trainer. Supply the train_lora.py script.',1]
  ];
  for(const [key,cn,en,t,u,j] of rows){
   if(j===0&&version===2||j===3&&version)continue;
   const [f,c]=DB.recipes[j],name=f.split('/').pop();
   add(key,cn,en,p(t,u)+`<div class="links">${ext(link(f),ic('gh',16)+L('原始配置','Source'))}<button data-download="${j}">${ic('file',16)}${L('下载 YAML','Download YAML')}</button></div>`+codebox(c,name))
  }
 }else if(page==='custom'){
  file='examples/custom/my_plugins.py';summary=L('把筛选器写成一个本地 Python 模块，注册短名称，在实验配置中引用。','Register a local Python curator and reference its short name in your experiment.');
  add('class','实现筛选器','Implement the curator',p('这个仓库示例继承 pass_filter，在原有验证基础上再剔除步数过长的正例。','The example extends pass_filter and rejects positive traces that exceed a step limit.')+codebox(DB.custom,'my_plugins.py','python'));
  add('load','加载插件','Load the plugin',codebox('plugins:\n  - ./my_plugins.py\nrings:\n  curator:\n    plugin: short_pass_filter\n    params:\n      max_steps: 40')+p('将模块文件放在配置文件旁。加载模块时会执行 Python 代码，只引入你信任的实现。','Place the module beside the YAML file. Importing it executes Python, so load only trusted modules.'));
  add('permissions','权限边界','Authority',p('人可以在启动前配置插件。模型通过 author_plugin 可按权限编写 mutator、judge、curator 和 objective。运行中的准入规则锁定，评测侧插件与训练侧隔离。','Before startup an operator can configure plugins. Subject to autonomy limits, author_plugin supports mutator, judge, curator and objective. The gate stays locked and evaluation uses independent instances.')+go('levels','查看自主等级','See autonomy levels'));
 }else if(page==='caps'){
  file='src/atoll/token_caps.py';summary=L('比较相同模型在不同输出预算下能交付多少正确答案。token-caps 是评测命令，单独列在插件目录之外。','Compare correct completions across token limits. token-caps is an evaluation command outside the plugin registry.');
  add('run','运行预算对照','Run a budget study',p('先设置问答模型、数据来源与验证器。上下文容量需覆盖最长输出和输入问题。','Configure a QA runner, data and verifier. Ensure the context fits the prompt and maximum completion.')+shell('uv run atoll token-caps -c examples/single_gpu/token_caps.yaml --models base=/path/to/base trained=/path/to/trained --caps 8192,16384,32000'));
  add('read','解读结果','Interpret scores',p('每个模型在最大上限下采样，再按相同回答是否能在较小上限内完整交付来计分。基础设施失败或无奖励的记录被排除，因长度终止的回答不计为完成。','Each model samples under the largest limit. The same answers are rescored at smaller limits. Infrastructure failures and missing rewards are excluded. A length stop is incomplete.')+note(L('这项对照能观察收益随上限的变化。它不能模拟模型事先知道较短预算时如何调整策略。','This measures sensitivity to a completion limit. It cannot simulate a model adapting its strategy to a smaller budget known in advance.')));
  add('related','关联插件','Related plugins',smallPlugins(['runner.chat','curator.shortest_correct','curator.overthink_cure_dpo']));
 }else{
  summary=L('关于插件、训练与评测的常见问题。','Common questions on plugins, training and evaluation.');
  add('none','为何权重没有变化？','Why are weights unchanged?',p('第 0 代只登记基座。训练代的默认训练器 noop 不更新权重。接入真实后端后，还需检查训练命令、样本数和检查点。','Generation zero records the base model. The default noop trainer never changes weights. Check the trainer, sample count and checkpoint output.')+smallPlugins(['trainer.noop','trainer.lora_script']));
  add('same','同名 Harbor 插件有什么区别？','Why two Harbor plugins?',p('benchmark.harbor 负责读取和组织题目。runner.harbor 负责执行任务并收集轨迹。','benchmark.harbor reads tasks. runner.harbor executes them and collects trajectories.')+smallPlugins(['benchmark.harbor','runner.harbor']));
  add('auth','导师和检索属于哪个环节？','Where do research tools belong?',p('导师咨询与论文检索属于 R7 工具，按配置与预算启用。外部咨询可能发送训练信息。','Mentor and search tools belong to R7 and are limited by configuration and budget. A mentor may receive training data.')+smallPlugins(['advisor.level4_scientist','advisor.agentic_orchestrator']));
  add('rev','为什么不同版本的数量不一致？','Why do totals differ?',p('切换顶部版本查看提交快照。bb11d60 有 39 个插件，c876ffa 加入 Holmes，fb67807 合入该功能并包含 shortest_correct。用户自写插件和没有内置实现的 objective 组未计入。','Use the selector to browse snapshots. bb11d60 has 39 plugins, c876ffa adds Holmes, and fb67807 includes both Holmes and shortest_correct. Custom implementations and the empty objective group are excluded.'));
 }
 renderDoc(crumb(L('文档','Docs'),'start',pageName)+'<h1>'+pageName+'</h1><p class="lead">'+summary+'</p>',blocks,file)
}
