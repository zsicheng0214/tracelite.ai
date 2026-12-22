/* Atoll RSI Live Observatory — Live Gist Telemetry + Bilingual Interactive Views */
(() => {
  const GIST_ID = '4d1cc9dac10bacae20745fcade57141e';
  const GIST_API_URL = `https://api.github.com/gists/${GIST_ID}`;
  const GIST_RAW_URL = `https://gist.githubusercontent.com/zsicheng0214/${GIST_ID}/raw/atoll_live_state.json`;
  const LOCAL_FALLBACK_URL = './data/state.json';

  let STATE = null;
  let ACTIVE_METRIC = 'macro';

  const isZh = () => document.documentElement.lang === 'zh-CN';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function fmtTime(iso) {
    if (!iso) return '—';
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    } catch (_) {
      return iso;
    }
  }

  async function loadLiveState() {
    // 1. Try instant local fallback first so first paint is <100ms
    if (!STATE) {
      try {
        const r0 = await fetch(LOCAL_FALLBACK_URL, { cache: 'no-store' });
        if (r0.ok) {
          STATE = await r0.json();
          renderAll();
        }
      } catch (_) {}
    }

    // 2. Fetch live sanitized GitHub Gist (zero-cache GitHub API, then raw fallback)
    try {
      const res = await fetch(`${GIST_API_URL}?_=${Date.now()}`, {
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'no-store',
      });
      if (res.ok) {
        const meta = await res.json();
        const fileObj = meta?.files?.['atoll_live_state.json'];
        if (fileObj?.content) {
          STATE = JSON.parse(fileObj.content);
          renderAll();
          return;
        }
      }
    } catch (_) {}

    try {
      const res2 = await fetch(`${GIST_RAW_URL}?_=${Date.now()}`, { cache: 'no-store' });
      if (res2.ok) {
        STATE = await res2.json();
        renderAll();
      }
    } catch (_) {}
  }

  function renderLiveHeader() {
    const pill = document.getElementById('livePill');
    const txt = document.getElementById('livePillText');
    const syncEl = document.getElementById('lastSyncTime');
    if (!STATE || !pill || !txt) return;

    const zh = isZh();
    const active = Number(STATE.active_count || 0);
    pill.classList.toggle('is-idle', active === 0);
    if (active > 0) {
      txt.textContent = zh
        ? `实时运行中 · ${active} 路实验在线`
        : `LIVE TELEMETRY · ${active} ACTIVE RUNS`;
    } else {
      txt.textContent = zh
        ? `观测就绪 · 全部最新结果已归档`
        : `OBSERVATORY READY · ALL LATEST RUNS ARCHIVED`;
    }
    if (syncEl) {
      syncEl.textContent = (zh ? '同步于 ' : 'Synced ') + fmtTime(STATE.updated_at);
    }
  }

  function renderLivePulse() {
    const list = document.getElementById('liveTasksList');
    const govBox = document.getElementById('governorLog');
    if (!STATE) return;
    const zh = isZh();

    if (list) {
      const tasks = STATE.active_tasks || [];
      if (!tasks.length) {
        list.innerHTML = `<li class="live-row"><div><div class="lr-tag">IDLE</div><div class="lr-title">${zh ? '当前无在跑 GPU 任务' : 'No active GPU trials at this moment'}</div><div class="lr-detail">${zh ? '所有最新消融与主干整合已完成并写入下方榜单。' : 'All recent ablations and consolidations have completed and are reflected below.'}</div></div><span class="badge badge-muted">READY</span></li>`;
      } else {
        list.innerHTML = tasks.map((t) => `
          <li class="live-row">
            <div>
              <div class="lr-tag">${esc(t.tag)}</div>
              <div class="lr-title">${esc(zh ? t.title_zh : t.title_en)}</div>
              <div class="lr-detail">${esc(zh ? t.detail_zh : t.detail_en)}</div>
            </div>
            <span class="badge badge-live">${esc(t.status)}</span>
          </li>
        `).join('');
      }
    }

    if (govBox) {
      const gov = STATE.level6_governor || {};
      const cycles = gov.cycles || [];
      const latest = cycles[cycles.length - 1];
      const retired = gov.retired_benchmarks || [];
      const mem = gov.meta_memory || [];
      const customMem = mem.find((m) => m.key !== 'initial_observation') || mem[mem.length - 1];

      const blocks = [];
      if (latest) {
        blocks.push(`
          <div class="gov-item">
            <div class="gi-k">${zh ? `Cycle ${latest.cycle} · 执行大脑` : `Cycle ${latest.cycle} · On-Weight Brain`}</div>
            <div class="gi-v">
              <strong>${esc(latest.brain_model || 'l4_continual_omni_v03')}</strong> →
              ${zh ? '自主分派 ' : 'Autonomously dispatched '}
              ${(latest.actions || []).map((a) => `<code>${esc(a.benchmark)}</code> (${esc(a.action_type)})`).join(', ') || esc(latest.decision_type)}
            </div>
          </div>
        `);
      }
      if (retired.length) {
        blocks.push(`
          <div class="gov-item is-retire">
            <div class="gi-k">${zh ? '自主退休止损赛道（0 人工干预）' : 'Autonomously Retired Tracks (Zero Human Stop)'}</div>
            <div class="gi-v">${retired.map((b) => `<code>${esc(b)}</code>`).join(' · ')} — ${zh ? '模型检测到连续 4+ 代被 Ring-6 拒绝且边际为负，主动停机避免空烧算力。' : 'Model detected 4+ consecutive Ring-6 rejections with negative deltas and retired them to halt wasted compute.'}</div>
          </div>
        `);
      }
      if (customMem) {
        blocks.push(`
          <div class="gov-item is-memory">
            <div class="gi-k">${zh ? `模型自写跨代元记忆 · ${customMem.key}` : `Self-Authored Persistent Meta-Memory · ${customMem.key}`}</div>
            <div class="gi-v">${esc(customMem.insight)}</div>
          </div>
        `);
      }
      govBox.innerHTML = blocks.join('');
    }
  }

  function renderAA5() {
    if (!STATE) return;
    const zh = isZh();
    const models = STATE.aa5_models || [];
    const chartEl = document.getElementById('aa5BarChart');
    const tbody = document.getElementById('aa5TableBody');
    const metricLabels = {
      macro: zh ? 'AA-Public-5 宏平均（1,138 题整卷封存）' : 'AA-Public-5 Macro Average (1,138 Whole Sealed Tasks)',
      gpqa: zh ? 'GPQA-Diamond（198 题博士科学 · 0 训练）' : 'GPQA-Diamond (198 PhD Science · Zero-Touch)',
      aime: zh ? 'AIME 2024 + 2025（60 题奥数竞赛 · 0 训练）' : 'AIME 2024 + 2025 (60 Olympiad Math · Zero-Touch)',
      ifeval: zh ? 'Google IFEval（541 题严格指令 · 0 截断）' : 'Google IFEval (541 Strict Instructions · 0 Truncation)',
      humaneval: zh ? 'EvalPlus HumanEval+（164 题严格 Python）' : 'EvalPlus HumanEval+ (164 Strict Python)',
      lcb6: zh ? 'LiveCodeBench v6（175 题 2025 新竞赛编程）' : 'LiveCodeBench v6 (175 Fresh 2025 Competitive Coding)',
    };
    const subEl = document.getElementById('aa5ChartSubtitle');
    if (subEl) subEl.textContent = metricLabels[ACTIVE_METRIC] || '';

    if (chartEl) {
      const sorted = [...models].sort((a, b) => (b[ACTIVE_METRIC] || 0) - (a[ACTIVE_METRIC] || 0));
      const maxVal = Math.max(...sorted.map((m) => Number(m[ACTIVE_METRIC] || 0)), 1);
      chartEl.innerHTML = sorted.map((m) => {
        const val = Number(m[ACTIVE_METRIC] || 0);
        const cls = [
          'bar-row',
          m.id === 'base' ? 'is-base' : '',
          m.id === 'ab1' ? 'is-ab1' : '',
          val === maxVal ? 'is-highlight' : '',
        ].filter(Boolean).join(' ');
        return `
          <li class="${cls}">
            <div class="bar-name">
              <span>${esc(zh ? m.name_zh : m.name_en)}</span>
              <span class="tag-mini">${esc(m.tag)}</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, val).toFixed(1)}%"></div></div>
            <div class="bar-val">${val.toFixed(2)}%</div>
          </li>
        `;
      }).join('');
    }

    if (tbody) {
      const bests = {
        gpqa: Math.max(...models.map((m) => m.gpqa || 0)),
        aime: Math.max(...models.map((m) => m.aime || 0)),
        ifeval: Math.max(...models.map((m) => m.ifeval || 0)),
        humaneval: Math.max(...models.map((m) => m.humaneval || 0)),
        lcb6: Math.max(...models.map((m) => m.lcb6 || 0)),
        macro: Math.max(...models.map((m) => m.macro || 0)),
      };
      const cell = (v, key, baseV) => {
        if (v == null) return '<td>—</td>';
        const isBest = v === bests[key];
        const isDrop = baseV != null && v < baseV - 0.1;
        const cls = isBest ? 'best num' : (isDrop ? 'drop num' : 'num');
        return `<td class="${cls}">${v.toFixed(2)}%</td>`;
      };
      const baseRow = models.find((m) => m.id === 'base') || {};
      tbody.innerHTML = models.map((m) => `
        <tr>
          <td><strong>${esc(zh ? m.name_zh : m.name_en)}</strong></td>
          ${cell(m.gpqa, 'gpqa', m.id === 'ab1' ? baseRow.gpqa : null)}
          ${cell(m.aime, 'aime', m.id === 'ab1' ? baseRow.aime : null)}
          ${cell(m.ifeval, 'ifeval', null)}
          ${cell(m.humaneval, 'humaneval', m.id === 'ab1' ? baseRow.humaneval : null)}
          ${cell(m.lcb6, 'lcb6', null)}
          ${cell(m.macro, 'macro', m.id === 'ab1' ? baseRow.macro : null)}
        </tr>
      `).join('');
    }

    // AB3 4B mini bars
    const ab3El = document.getElementById('ab3MiniBars');
    if (ab3El) {
      const rows = STATE.ab3_cross_4b || [];
      ab3El.innerHTML = rows.map((r) => `
        <div class="mini-row">
          <span>${esc(zh ? r.bench_zh : r.bench_en)}</span>
          <div class="mini-track">
            <div class="mini-base" style="width:${r.base}%"></div>
            <div class="mini-gain" style="left:${r.base}%;width:${Math.max(0, r.atoll - r.base)}%"></div>
          </div>
          <span class="num" style="text-align:right">${r.base.toFixed(1)}% → <strong style="color:var(--accent)">${r.atoll.toFixed(1)}%</strong></span>
        </div>
      `).join('');
    }
  }

  function buildSparkline(points, gen0, champ) {
    const W = 260, H = 60, padX = 8, padY = 8;
    const pts = (points && points.length >= 2)
      ? points
      : [{ gen: 0, pct: gen0, admitted: true }, { gen: 1, pct: champ, admitted: true }];

    const vals = pts.map((p) => Number(p.pct));
    const minV = Math.max(0, Math.min(...vals, gen0) - 6);
    const maxV = Math.min(100, Math.max(...vals, champ) + 6);
    const spanV = Math.max(8, maxV - minV);
    const maxG = Math.max(1, pts.length - 1);

    const coords = pts.map((p, i) => ({
      x: padX + (i / maxG) * (W - padX * 2),
      y: H - padY - ((Number(p.pct) - minV) / spanV) * (H - padY * 2),
      admitted: p.admitted,
      pct: p.pct,
      gen: p.gen,
    }));

    const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const areaD = `${pathD} L${coords[coords.length - 1].x.toFixed(1)},${H - padY} L${coords[0].x.toFixed(1)},${H - padY} Z`;

    const dots = coords.map((c) => c.admitted
      ? `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3.2" fill="#0F766E" stroke="#FFFFFF" stroke-width="1.2"><title>G${c.gen}: ${c.pct}% (ADMIT)</title></circle>`
      : `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="2.7" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.3"><title>G${c.gen}: ${c.pct}% (REJECT)</title></circle>`
    ).join('');

    return `
      <svg class="dc-spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
        <path d="${areaD}" fill="rgba(17,17,17,0.045)"></path>
        <path d="${pathD}" fill="none" stroke="#111111" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></path>
        ${dots}
      </svg>
    `;
  }

  function renderDomains() {
    const grid = document.getElementById('domainGrid');
    if (!STATE || !grid) return;
    const zh = isZh();
    const doms = (STATE.domains || []).filter((d) => d.id !== 'reasoning_gym_hard');

    grid.innerHTML = doms.map((d) => {
      const statusBadge = d.retired_by_l6
        ? `<span class="badge badge-muted">${zh ? 'L6 已退休' : 'L6 Retired'}</span>`
        : `<span class="badge badge-live">${zh ? '主干保留' : 'Spine Active'}</span>`;
      const v03Text = d.omni_v03 != null
        ? `${zh ? 'Omni-v03 统一权重' : 'Omni-v03 Unified'}: <strong>${d.omni_v03.toFixed(2)}%</strong>`
        : '';
      return `
        <article class="domain-card">
          <div>
            <div class="dc-top">
              <div>
                <div class="dc-name">${esc(zh ? d.name_zh : d.name_en)}</div>
                <div class="dc-sub mono">${esc(d.name_en)} · ${d.tasks} ${zh ? '冻结题' : 'frozen'}</div>
              </div>
              ${statusBadge}
            </div>
            <div class="dc-scores">
              <span class="dc-champ num">${d.champion.toFixed(2)}%</span>
              <span class="dc-delta">+${d.delta_pp.toFixed(2)} pp</span>
            </div>
            ${buildSparkline(d.points, d.gen0, d.champion)}
          </div>
          <div class="dc-foot">
            <span>Gen-0 ${d.gen0.toFixed(1)}%</span>
            <span>${v03Text}</span>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderAll() {
    renderLiveHeader();
    renderLivePulse();
    renderAA5();
    renderDomains();
  }

  // Metric switcher bindings
  document.querySelectorAll('.metric-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      ACTIVE_METRIC = btn.dataset.metric || 'macro';
      document.querySelectorAll('.metric-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderAA5();
    });
  });

  // Lab Notebook tab bindings
  document.querySelectorAll('.nb-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.nb-tab').forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      document.querySelectorAll('.nb-panel').forEach((p) => { p.hidden = p.id !== `panel-${target}`; });
    });
  });

  // React instantly to TraceLite site-wide EN/ZH toggle
  document.addEventListener('tracelite:language', () => renderAll());

  loadLiveState();
  setInterval(loadLiveState, 90000);
})();
