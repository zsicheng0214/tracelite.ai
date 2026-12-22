'use strict';

const by = id => document.getElementById(id);
const all = query => [...document.querySelectorAll(query)];
const root = document.documentElement;
const offline = location.protocol === 'file:';
const docsPath = offline ? '../hub/index.html' : '../hub/';
const prefs = 'atoll.docs.';
function read(key) {
  try { return JSON.parse(localStorage.getItem(prefs + key)); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem(prefs + key, JSON.stringify(value)); } catch {}
}
let lang = siteLanguage();
let dark = !!read('theme');
let step = 0, level = 1, timer, toastTimer;
const L = (zh, en) => lang ? en : zh;

all('[data-icon]').forEach(el => {
  const k = el.dataset.icon;
  el.innerHTML = k === 'logo' ? logo : ic(k, k === 'gh' ? 21 : 19);
});
all('[data-en]').forEach(el => { el.dataset.zh = el.textContent; });
if (offline) all('a[href^="../hub/"]').forEach(el => {
  el.setAttribute('href', el.getAttribute('href').replace('../hub/',docsPath));
});

// Ring numbers are interface IDs. Data passes through the runner before scoring.
const rings = [
  [1, 'mutator', 'layers', 'TaskBatch',
   ['任务生成', '从训练划分中选题，按计划组合原题和变体。留出题与最终测试题保持隔离。', '训练任务池、历史表现与选题计划', '这一代要执行的任务批次'],
   ['Tasks', 'Select training tasks and optional variants. Keep held-out and final tasks out of the batch.', 'Training pool, past results and selection plan', 'A task batch for this generation']],
  [3, 'runner', 'play', 'RolloutRecord[]',
   ['轨迹采样', '让当前模型逐题尝试，记录回答、工具调用与终止原因。可选修复器会重试尚未解出的训练题。', '任务批次、当前模型与生成预算', '每次尝试的完整轨迹及用量'],
   ['Rollouts', 'Run the student on each task. Record answers, tool use and stop reasons. Optional repair retries unsolved training tasks.', 'Task batch, student model and generation budget', 'One trajectory and usage record per attempt']],
  [2, 'judge', 'judge', 'Verdict[]',
   ['判分与归因', '根据任务验证结果判分。可选的 Holmes 插件会为符合条件的失败轨迹提出一个可调查的问题。', '轨迹记录和任务验证结果', '通过标记、奖励与可选归因信息'],
   ['Judging', 'Score the attempts. The optional Holmes plugin can suggest one question to investigate for an eligible training failure.', 'Trajectories and verifier results', 'Pass status, reward and optional attribution']],
  [4, 'curator', 'filter', 'CuratedDataset',
   ['数据筛选', '将轨迹与判分结果逐条匹配。筛选器决定保留哪些示范、如何构造偏好对，以及是否回放旧样本。', '轨迹、判分结果和历史样本', '供训练使用的示范和偏好对'],
   ['Curation', 'Join attempts to verdicts. The curator selects demonstrations, builds preference pairs and decides which past examples to replay.', 'Attempts, verdicts and past examples', 'Demonstrations and preference pairs']],
  [5, 'trainer', 'training', 'CheckpointRef',
   ['权重训练', '训练后端用筛选后的数据更新学生模型。切换到真实训练前，可用 noop 检查数据与接口。', '起始权重、训练数据与超参数', '候选模型的检查点和训练指标'],
   ['Training', 'Train the student on the curated data. Use the noop backend to check the handoff before updating any weights.', 'Starting weights, dataset and hyperparameters', 'Candidate checkpoint and training metrics']],
  [6, 'gate', 'gate', 'GateReport',
   ['评测准入', '按预先设定的规则，在留出题上比较候选模型与基线。未达标时保留原模型，最终测试集继续封存。', '候选模型与基线的留出评测结果', '准入决定、分数变化与理由'],
   ['Admission', 'Compare the candidate and baseline on held-out tasks under fixed rules. Keep the incumbent if the candidate falls short. The final split remains sealed.', 'Held-out scores for candidate and baseline', 'Decision, score change and rationale']],
  [7, 'advisor', 'idea', 'NextGenPlan',
   ['科研决策', '顾问根据本代报告规划下一步。引擎过滤超出自主等级的修改，再把剩下的计划交给下一代。', '准入报告、训练统计和决策权限', '下一代的选题、插件与训练计划'],
   ['Planning', 'The advisor proposes a new plan. The engine filters decisions outside the allowed autonomy level before the next generation.', 'Admission report, training statistics and permissions', 'Next task mix, plugin choices and training plan']]
];

function showStage(focus = false) {
  const [n, role, , output, ...texts] = rings[step];
  const [name, purpose, input, result] = texts[lang];
  by('track').innerHTML = rings.map(([num, key, icon, type, ...copy], i) =>
    `<button data-step="${i}" class="step ${i < step ? 'done' : ''}" aria-pressed="${i === step}" aria-label="R${num} ${copy[lang][0]}">
       <span class="icon">${ic(icon,26)}</span><small>R${num}</small><strong>${copy[lang][0]}</strong>
     </button>`).join('');
  by('stage').innerHTML =
    `<div><h3>R${n} · ${name}</h3><p>${purpose}</p>
      <a class="text-link" href="${docsPath}#/category/${role}">${ic('grid',17)}${L('查看本环插件','Explore these plugins')}</a></div>
     <div><b>${L('输入','Input')}</b><p>${input}</p></div>
     <div><b>${L('输出','Output')}</b><p>${result}</p><code>${output}</code></div>`;
  if (focus) by('track').children[step].focus({preventScroll:true});
}
function play(on) {
  clearInterval(timer);
  timer = null;
  if (on) {
    if (step === rings.length - 1) { step = 0; showStage(); }
    timer = setInterval(() => {
      step++;
      showStage();
      if (step === rings.length - 1) play(false);
    }, 4500);
  }
  by('play').setAttribute('aria-pressed', String(on));
  const pause = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5" stroke="currentColor" fill="none" stroke-width="1.5"/><path d="M8 6v8m4-8v8" stroke="currentColor" stroke-width="2"/></svg>';
  by('play').innerHTML = on ? pause + L('暂停演示','Pause') : ic('play',20) + L('播放演示','Play');
}
by('track').onclick = e => {
  const el = e.target.closest('[data-step]');
  if (!el) return;
  play(false);
  step = Number(el.dataset.step);
  showStage(true);
};
by('play').onclick = () => play(!timer);
document.addEventListener('visibilitychange', () => { if (document.hidden) play(false); });

const levels = [
  ['人工方案','人来指定训练流程。固定数据策略与训练参数，用作后续实验的基线。','记录起始模型的表现和重复运行的波动。',
   'Human recipe','People choose the data policy and training parameters. This fixes the baseline for later experiments.','Record the starting score and run-to-run variation.'],
  ['数据策略','模型可以决定出哪些题、保留哪些轨迹，以及如何混合训练数据。训练参数依然固定。','在同等预算下，与人工数据方案对照。',
   'Data policy','The model can choose which tasks to generate, which attempts to keep and how to mix data. Training settings stay fixed.','Compare with the human data recipe at the same budget.'],
  ['训练策略','模型还能调整学习率、训练轮数和训练器，并从已有的损失函数中选择。','与固定方案和随机搜索分别对照。',
   'Training policy','The model can also change learning rate, epochs and trainer, and choose among existing loss functions.','Compare against both the fixed recipe and random search.'],
  ['训练算法','模型可以编写新的训练损失。需要通过检查，并由训练器确认实际使用了这份代码。','与最好的 L2 结果对照。',
   'Training algorithms','The model can write a new loss. Its code must pass review and the trainer must confirm actual use.','Compare against the best L2 result.'],
  ['改进者自身','L4a 用以往设计实验的经验训练科研模型，再让新旧版本分别指导起点相同的学生。','在新任务上比较学生表现，连续两次胜出才能证明进步。',
   'The improver','L4a trains the scientist on past experiments. Old and new scientists then guide fresh students from matched starting points.','Compare their students on new tasks. Progress requires two successive wins.']
];
function showLevel() {
  const [name, freedom, test] = levels[level].slice(lang * 3);
  all('[data-level]').forEach(el => el.setAttribute('aria-pressed', String(+el.dataset.level === level)));
  by('level-text').innerHTML = `<h3>L${level} · ${name}</h3><p>${freedom}</p><p>${test}</p>`;
  by('filename').textContent = level === 4 ? 'Shell · L4a' : 'atoll.yaml';
  const advisor = level === 0 ? 'deficit_weighted' : 'level4_scientist';
  const code = level === 4 ? 'uv run atoll evolve evolve.yaml' :
    level === 3 ? `autonomy:
  max_level: L3
rings:
  advisor: level4_scientist
  trainer:
    plugin: command
    params:
      supports_objective: true
      command: >-
        python train.py --out "{out_dir}"
        --objective "{objective_path}"` :
    `autonomy:
  max_level: L${level}
  fixed_recipe:
    learning_rate: 1.0e-4
    epochs: 2.0
rings:
  advisor: ${advisor}`;
  by('snippet').innerHTML = code.replace(/^(\s*[a-z_]+:)/gm, '<span>$1</span>');
  by('snippet-note').textContent = [
    L('把这段配置合并到实验 YAML 中。规则顾问不需要外部模型。','Merge into your experiment YAML. The rule-based advisor needs no external model.'),
    L('配置片段。另需在 scientist 中指定科研模型与服务地址。','Configuration fragment. Set the scientist model and endpoint separately.'),
    L('配置片段。模型未调整的参数沿用 fixed_recipe。请另行配置 scientist。','Configure the scientist separately. Unchanged parameters retain their fixed_recipe values.'),
    L('另需配置 scientist。请替换示例中的 train.py，读取输出目录内的训练输入，加载指定损失并在 checkpoint.json 的指标中报告 objective_sha256。','Configure the scientist. Supply a train.py that reads the training inputs from the output directory, loads the loss and records objective_sha256 in checkpoint.json metrics.'),
    L('L4 使用独立流程。先准备包含练习、训练和考试设置的 evolve.yaml。','L4 has a separate workflow. Prepare evolve.yaml with practice, training and exam settings first.')
  ][level];
}
for (const i of levels.keys()) {
  const el = document.createElement('button');
  el.dataset.level = i;
  el.textContent = 'L' + i;
  el.onclick = () => {level = i; showLevel();};
  by('choices').append(el);
}

function menu(open) {
  by('menu').setAttribute('aria-expanded', String(open));
  by('menu').setAttribute('aria-label', open ? L('关闭菜单','Close menu') : L('打开菜单','Open menu'));
  by('nav').classList.toggle('open', open);
  by('menu').innerHTML = ic(open ? 'close' : 'burger', 23);
}
function theme() {
  root.dataset.theme = dark ? 'dark' : 'light';
  by('theme').innerHTML = ic(dark ? 'light' : 'dark',20);
  by('theme').setAttribute('aria-label', dark ? L('浅色模式','Light mode') : L('深色模式','Dark mode'));
}
function render() {
  root.lang = lang ? 'en' : 'zh-CN';
  all('[data-manual]').forEach(el => {
    const file = el.dataset.manual || (offline ? 'index.html' : '');
    el.href = '../docs/' + (lang ? 'en/' : '') + file;
  });
  document.title = 'Atoll · ' + L('递归自我改进实验框架','Recursive self-improvement');
  all('[data-en]').forEach(el => {el.textContent = lang ? el.dataset.en : el.dataset.zh;});
  by('lang').setAttribute('aria-label', L('Switch to English','切换为中文'));
  by('nav').setAttribute('aria-label', L('主导航','Main navigation'));
  by('track').setAttribute('aria-label', L('执行顺序','Execution order'));
  by('choices').setAttribute('aria-label', L('自主等级','Autonomy levels'));
  all('.copy').forEach(el => el.setAttribute('aria-label',L('复制代码','Copy code')));
  menu(false);
  theme();
  showStage();
  play(false);
  showLevel();
}
by('menu').onclick = () => menu(!by('nav').classList.contains('open'));
document.addEventListener('click', e => {
  if (!e.composedPath().includes(by('menu')) && by('nav').classList.contains('open')) menu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && by('nav').classList.contains('open')) {menu(false);by('menu').focus();}
});
by('theme').onclick = () => {dark = !dark; save('theme', dark); theme();};
by('lang').onclick = () => {lang = 1-lang; setSiteLanguage(lang); render();};
all('.copy').forEach(el => el.onclick = async () => {
  const text = el.closest('.clone,.example').querySelector('code').textContent;
  try { await navigator.clipboard.writeText(text); }
  catch { window.prompt(L('复制以下内容','Copy this text'),text); return; }
  by('status').textContent = L('已复制到剪贴板','Copied to clipboard');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => by('status').textContent = '',2000);
});
function currentSection() {
  const selected = ['levels','loop'].find(id => by(id).getBoundingClientRect().top <= 130) || 'top';
  all('#nav a[href^="#"]').forEach(el => {
    if (el.hash === '#' + selected) el.setAttribute('aria-current','location');
    else el.removeAttribute('aria-current');
  });
}
addEventListener('scroll',currentSection,{passive:true});
addEventListener('pageshow', e => {
  if (e.persisted) {lang = siteLanguage(); dark = !!read('theme'); render();}
  currentSection();
});
render();
