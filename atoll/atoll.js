/* Atoll RSI Live Observatory — Animated 7-Ring Engine, Direction Board & Live Thought Stream */
(() => {
  const GIST_ID = '4d1cc9dac10bacae20745fcade57141e';
  const GIST_API_URL = `https://api.github.com/gists/${GIST_ID}`;
  const GIST_RAW_URL = `https://gist.githubusercontent.com/zsicheng0214/${GIST_ID}/raw/atoll_live_state.json`;
  const LOCAL_FALLBACK_URL = './data/state.json';

  let STATE = null;
  let ACTIVE_METRIC = 'macro';
  let THOUGHT_IDX = 0;
  let THOUGHT_PAUSED = false;
  let TYPE_TIMER = null;
  let AUTO_ROTATE_TIMER = null;
  let NEXT_SYNC_SEC = 90;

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
    NEXT_SYNC_SEC = 90;
    if (!STATE) {
      try {
        const r0 = await fetch(LOCAL_FALLBACK_URL, { cache: 'no-store' });
        if (r0.ok) {
          STATE = await r0.json();
          renderAll();
        }
      } catch (_) {}
    }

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
    const totalGens = Number((STATE.headline_stats || {}).total_gens_logged || 56);
    pill.classList.toggle('is-idle', active === 0);
    if (active > 0) {
      txt.textContent = zh
        ? `实时进化中 · 第 ${totalGens} 代 · ${active} 路并行`
        : `LIVE ENGINE · ${totalGens} GENS · ${active} ACTIVE`;
    } else {
      txt.textContent = zh
        ? `已累计 ${totalGens} 代 · 等待下一轮触发`
        : `${totalGens} GENS ARCHIVED · STANDBY`;
    }
    if (syncEl) {
      syncEl.textContent = (zh ? '遥测同步 ' : 'Synced ') + fmtTime(STATE.updated_at);
    }
  }

  function renderSevenRingOrbital() {
    const stage = document.getElementById('ringOrbitalStage');
    const metricsRow = document.getElementById('ringMetricsRow');
    if (!STATE || !stage) return;

    const zh = isZh();
    const activeCount = Number(STATE.active_count || 0);
    const activeRings = new Set((STATE.active_rings || []).map(Number));
    if (activeCount > 0 && activeRings.size === 0) {
      activeRings.add(5);
      activeRings.add(6);
    }
    const stats = STATE.headline_stats || {};
    const totalGens = Number(stats.total_gens_logged || 56);
    const totalAdmits = Number(stats.total_admits_logged || 17);

    const rings = [
      { id: 1, en: 'R1 · Synth', zh: 'R1 出题' },
      { id: 2, en: 'R2 · Verify', zh: 'R2 判据' },
      { id: 3, en: 'R3 · Rollout', zh: 'R3 采样' },
      { id: 4, en: 'R4 · Curate', zh: 'R4 策展' },
      { id: 5, en: 'R5 · Train', zh: 'R5 训权重' },
      { id: 6, en: 'R6 · Gate', zh: 'R6 门禁' },
      { id: 7, en: 'R7 · Brain', zh: 'R7 元大脑' },
    ];

    const cx = 170, cy = 152, rad = 112;
    const nodeElems = rings.map((r, i) => {
      const angle = (-Math.PI / 2) + (i * 2 * Math.PI) / 7;
      const x = cx + rad * Math.cos(angle);
      const y = cy + rad * Math.sin(angle);
      const lx = cx + (rad + 30) * Math.cos(angle);
      const ly = cy + (rad + 26) * Math.sin(angle);
      const isAct = activeRings.has(r.id);
      const anchor = Math.abs(Math.cos(angle)) < 0.25 ? 'middle' : (Math.cos(angle) > 0 ? 'start' : 'end');
      const tx = anchor === 'start' ? x + 15 : (anchor === 'end' ? x - 15 : lx);
      const ty = Math.abs(Math.cos(angle)) < 0.25 ? ly + 4 : y + 4;
      return `
        <g>
          ${isAct ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="rgba(15,118,110,0.22)" class="ring-node-pulse"></circle>` : ''}
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isAct ? 9.5 : 7.5}"
            fill="${isAct ? '#0F766E' : '#FFFFFF'}"
            stroke="${isAct ? '#0F766E' : '#111111'}" stroke-width="1.6"></circle>
          <text x="${x.toFixed(1)}" y="${(y + 3.2).toFixed(1)}" text-anchor="middle"
            font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="600"
            fill="${isAct ? '#FFFFFF' : '#111111'}">${r.id}</text>
          <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}"
            font-family="IBM Plex Mono, Noto Sans SC, sans-serif" font-size="10.5"
            font-weight="${isAct ? '600' : '400'}"
            fill="${isAct ? '#0F766E' : '#5A5A5A'}">${esc(zh ? r.zh : r.en)}</text>
        </g>
      `;
    }).join('');

    const orbitPath = `M ${cx} ${cy - rad} A ${rad} ${rad} 0 1 1 ${(cx - 0.01).toFixed(2)} ${cy - rad}`;
    const pulseDots = activeCount > 0 ? `
      <circle r="4.2" fill="#0F766E">
        <animateMotion dur="5.2s" repeatCount="indefinite" path="${orbitPath}" />
      </circle>
      <circle r="3.0" fill="#111111" opacity="0.65">
        <animateMotion dur="5.2s" begin="2.6s" repeatCount="indefinite" path="${orbitPath}" />
      </circle>
    ` : '';

    stage.innerHTML = `
      <svg class="ring-svg ${activeCount === 0 ? 'is-idle' : ''}" viewBox="0 0 340 304" role="img" aria-label="Atoll 7-Ring Closed Loop">
        <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="rgba(17,17,17,0.10)" stroke-width="1.2"></circle>
        <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="${activeCount > 0 ? '#0F766E' : '#8A8A88'}" stroke-width="1.6" class="ring-orbit-dash"></circle>
        <circle cx="${cx}" cy="${cy}" r="54" fill="#FFFFFF" stroke="rgba(17,17,17,0.12)" stroke-width="1"></circle>
        ${pulseDots}
        ${nodeElems}
        <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-family="Source Serif 4, Georgia, serif" font-size="30" font-weight="600" fill="#111111">${totalGens}</text>
        <text x="${cx}" y="${cy + 11}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" letter-spacing="1.4" fill="#5A5A5A">${zh ? '累计进化代数' : 'GENERATIONS'}</text>
        <text x="${cx}" y="${cy + 27}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="${activeCount > 0 ? '#0F766E' : '#8A8A88'}">${activeCount > 0 ? (zh ? `● ${activeCount} 路运行中` : `● ${activeCount} LIVE`) : (zh ? '待命' : 'IDLE')}</text>
      </svg>
    `;

    if (metricsRow) {
      metricsRow.innerHTML = `
        <div class="rm-box">
          <div class="rm-val num">${totalGens}</div>
          <div class="rm-lbl">${zh ? '累计代数' : 'Total Gens'}</div>
        </div>
        <div class="rm-box">
          <div class="rm-val is-accent num">${totalAdmits}</div>
          <div class="rm-lbl">${zh ? '门禁晋升' : 'Ring-6 Admits'}</div>
        </div>
        <div class="rm-box">
          <div class="rm-val num" id="countdownVal">${NEXT_SYNC_SEC}s</div>
          <div class="rm-lbl">${zh ? '下次同步' : 'Next Sync'}</div>
        </div>
      `;
    }
  }

  function buildPhaseRail(phase, zh) {
    const stages = [
      { id: 'PLANNING', en: 'Plan', zh: '思考规划' },
      { id: 'SAMPLING', en: 'Sample', zh: '采样' },
      { id: 'TRAINING', en: 'Train', zh: '训权重' },
      { id: 'EVALUATING', en: 'Ring-6 Eval', zh: '门禁评测' },
    ];
    const idx = Math.max(0, stages.findIndex((s) => s.id === phase));
    return `<div class="phase-rail">${stages.map((s, i) => {
      const cls = i < idx ? 'ph-step is-done' : (i === idx ? 'ph-step is-now' : 'ph-step');
      const sep = i < stages.length - 1 ? '<span class="ph-arr">→</span>' : '';
      return `<span class="${cls}">${i === idx ? '● ' : ''}${zh ? s.zh : s.en}</span>${sep}`;
    }).join('')}</div>`;
  }

  function renderDirectionBoard() {
    const optList = document.getElementById('liveTasksList');
    const mastGrid = document.getElementById('masteredGrid');
    const govBox = document.getElementById('governorLog');
    if (!STATE) return;
    const zh = isZh();

    if (optList) {
      const tasks = STATE.active_tasks || [];
      if (!tasks.length) {
        optList.innerHTML = `<li class="live-row"><div><div class="lr-tag">STANDBY</div><div class="lr-title">${zh ? '当前周期已全部收官，暂无排队 GPU' : 'Current cycle complete — no active GPU runs'}</div><div class="lr-detail">${zh ? '全部已验证结果已更新至下方封存榜单与六域曲线。' : 'All verified checkpoints are archived in the leaderboards below.'}</div></div><span class="badge badge-muted">READY</span></li>`;
      } else {
        optList.innerHTML = tasks.map((t) => `
          <li class="live-row is-running">
            <div>
              <div class="lr-tag">${esc(t.tag)} ${t.gen ? `· ${esc(t.gen)}` : ''}</div>
              <div class="lr-title">${esc(zh ? t.title_zh : t.title_en)}</div>
              <div class="lr-detail">${esc(zh ? t.detail_zh : t.detail_en)}</div>
              ${buildPhaseRail(t.phase || 'TRAINING', zh)}
            </div>
            <span class="badge badge-live">${esc(t.status)}</span>
          </li>
        `).join('');
      }
    }

    if (mastGrid) {
      const doms = (STATE.domains || []).filter((d) => d.status !== 'OPTIMIZING' && d.champion > d.gen0 + 0.5);
      mastGrid.innerHTML = doms.map((d) => `
        <div class="m-chip">
          <div>
            <div class="mc-name">${esc(zh ? d.name_zh : d.name_en)}</div>
            <div class="mc-meta">${d.gens_run}${zh ? ' 代' : ' gens'} · ${d.retired_by_l6 ? (zh ? 'L6 已退休' : 'L6 Retired') : (zh ? '主干合一' : 'Unified')}</div>
          </div>
          <div class="mc-meta" style="text-align:right">
            <div>${d.gen0.toFixed(0)}% → <strong>${d.champion.toFixed(1)}%</strong></div>
            <div class="mc-gain">+${d.delta_pp.toFixed(1)} pp</div>
          </div>
        </div>
      `).join('');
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
              ${(latest.actions || []).map((a) => `<code>${esc(a.benchmark)}</code>`).join(' · ') || esc(latest.decision_type)}
            </div>
          </div>
        `);
      }
      if (retired.length) {
        blocks.push(`
          <div class="gov-item is-retire">
            <div class="gi-k">${zh ? '自主退休止损赛道（0 人工停机）' : 'Autonomously Retired Tracks (Zero Human Stop)'}</div>
            <div class="gi-v">${retired.map((b) => `<code>${esc(b)}</code>`).join(' · ')} — ${zh ? '检测到连续 4+ 代被拒且边际为负，主动止损避免空烧算力。' : 'Detected 4+ consecutive rejections with negative deltas; retired automatically.'}</div>
          </div>
        `);
      }
      if (customMem) {
        blocks.push(`
          <div class="gov-item is-memory">
            <div class="gi-k">${zh ? `跨代元记忆 · ${customMem.key}` : `Persistent Meta-Memory · ${customMem.key}`}</div>
            <div class="gi-v">${esc(customMem.insight)}</div>
          </div>
        `);
      }
      govBox.innerHTML = blocks.join('');
    }
  }

  function renderThoughtStream(animate = true) {
    const metaEl = document.getElementById('tcMetaStrip');
    const textEl = document.getElementById('tcText');
    const outEl = document.getElementById('tcOutcome');
    const dotsEl = document.getElementById('tcDots');
    const pauseBtn = document.getElementById('tcPause');
    if (!STATE || !textEl) return;

    const thoughts = STATE.thought_stream || [];
    if (!thoughts.length) return;
    if (THOUGHT_IDX >= thoughts.length) THOUGHT_IDX = 0;

    const zh = isZh();
    const item = thoughts[THOUGHT_IDX];

    if (metaEl) {
      metaEl.innerHTML = `
        <span class="tc-pill is-emerald">${esc(item.level)}</span>
        <span class="tc-pill">${esc(item.domain)} · ${esc(item.gen_label)}</span>
        <span class="tc-pill">${zh ? '大脑' : 'Brain'}: ${esc(item.brain)}</span>
        <span class="tc-pill">${zh ? '自创动作' : 'Action'}: ${esc(item.action)}</span>
      `;
    }
    if (outEl) {
      outEl.textContent = (zh ? '结果 / 状态：' : 'Outcome / State: ') + (item.outcome || '—');
    }
    if (dotsEl) {
      dotsEl.innerHTML = thoughts.map((_, i) => `<button type="button" class="tc-dot ${i === THOUGHT_IDX ? 'is-active' : ''}" data-tidx="${i}" aria-label="Thought ${i + 1}"></button>`).join('');
      dotsEl.querySelectorAll('.tc-dot').forEach((btn) => {
        btn.addEventListener('click', () => {
          THOUGHT_IDX = Number(btn.dataset.tidx || 0);
          renderThoughtStream(true);
        });
      });
    }
    if (pauseBtn) {
      pauseBtn.textContent = THOUGHT_PAUSED ? (zh ? '▶ 播放' : '▶ Play') : (zh ? '❚❚ 暂停' : '❚❚ Pause');
    }

    const fullText = zh ? (item.thought_zh || item.thought_en) : (item.thought_en || item.thought_zh);
    if (TYPE_TIMER) clearInterval(TYPE_TIMER);

    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      textEl.innerHTML = `${esc(fullText)}<span class="tc-cursor" aria-hidden="true"></span>`;
      return;
    }

    let pos = 0;
    const step = Math.max(2, Math.ceil(fullText.length / 55));
    textEl.innerHTML = '<span class="tc-cursor" aria-hidden="true"></span>';
    TYPE_TIMER = setInterval(() => {
      pos = Math.min(fullText.length, pos + step);
      textEl.innerHTML = `${esc(fullText.slice(0, pos))}<span class="tc-cursor" aria-hidden="true"></span>`;
      if (pos >= fullText.length) {
        clearInterval(TYPE_TIMER);
        TYPE_TIMER = null;
      }
    }, 24);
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
        const cls = ['bar-row', m.id === 'base' ? 'is-base' : '', m.id === 'ab1' ? 'is-ab1' : '', val === maxVal ? 'is-highlight' : ''].filter(Boolean).join(' ');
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
      const baseRow = models.find((m) => m.id === 'base') || {};
      const cell = (v, key, baseV) => {
        if (v == null) return '<td>—</td>';
        const cls = v === bests[key] ? 'best num' : (baseV != null && v < baseV - 0.1 ? 'drop num' : 'num');
        return `<td class="${cls}">${v.toFixed(2)}%</td>`;
      };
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
    const pts = (points && points.length >= 2) ? points : [{ gen: 0, pct: gen0, admitted: true }, { gen: 1, pct: champ, admitted: true }];
    const vals = pts.map((p) => Number(p.pct));
    const minV = Math.max(0, Math.min(...vals, gen0) - 6);
    const maxV = Math.min(100, Math.max(...vals, champ) + 6);
    const spanV = Math.max(8, maxV - minV);
    const maxG = Math.max(1, pts.length - 1);
    const coords = pts.map((p, i) => ({
      x: padX + (i / maxG) * (W - padX * 2),
      y: H - padY - ((Number(p.pct) - minV) / spanV) * (H - padY * 2),
      admitted: p.admitted, pct: p.pct, gen: p.gen,
    }));
    const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const areaD = `${pathD} L${coords[coords.length - 1].x.toFixed(1)},${H - padY} L${coords[0].x.toFixed(1)},${H - padY} Z`;
    const dots = coords.map((c) => c.admitted
      ? `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3.2" fill="#0F766E" stroke="#FFFFFF" stroke-width="1.2"><title>G${c.gen}: ${c.pct}% (ADMIT)</title></circle>`
      : `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="2.7" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.3"><title>G${c.gen}: ${c.pct}% (REJECT)</title></circle>`
    ).join('');
    return `<svg class="dc-spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${areaD}" fill="rgba(17,17,17,0.045)"></path><path d="${pathD}" fill="none" stroke="#111111" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></path>${dots}</svg>`;
  }

  function renderDomains() {
    const grid = document.getElementById('domainGrid');
    if (!STATE || !grid) return;
    const zh = isZh();
    const doms = (STATE.domains || []).filter((d) => d.id !== 'reasoning_gym_hard');
    grid.innerHTML = doms.map((d) => {
      const statusBadge = d.status === 'OPTIMIZING'
        ? `<span class="badge badge-live">${zh ? '● 优化中' : '● Optimizing'}</span>`
        : (d.retired_by_l6
          ? `<span class="badge badge-muted">${zh ? 'L6 已退休' : 'L6 Retired'}</span>`
          : `<span class="badge badge-ink">${zh ? '主干已合入' : 'Consolidated'}</span>`);
      const v03Text = d.omni_v03 != null ? `${zh ? 'Omni-v03 统一权重' : 'Omni-v03 Unified'}: <strong>${d.omni_v03.toFixed(2)}%</strong>` : '';
      return `
        <article class="domain-card">
          <div>
            <div class="dc-top">
              <div>
                <div class="dc-name">${esc(zh ? d.name_zh : d.name_en)}</div>
                <div class="dc-sub mono">${esc(d.name_en)} · ${d.gens_run} ${zh ? '代' : 'gens'} · ${d.tasks} ${zh ? '冻结题' : 'frozen'}</div>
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
    renderSevenRingOrbital();
    renderDirectionBoard();
    renderThoughtStream(false);
    renderAA5();
    renderDomains();
  }

  // Controls
  document.querySelectorAll('.metric-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      ACTIVE_METRIC = btn.dataset.metric || 'macro';
      document.querySelectorAll('.metric-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderAA5();
    });
  });

  document.querySelectorAll('.nb-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.nb-tab').forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      document.querySelectorAll('.nb-panel').forEach((p) => { p.hidden = p.id !== `panel-${target}`; });
    });
  });

  document.getElementById('tcPrev')?.addEventListener('click', () => {
    const n = (STATE?.thought_stream || []).length || 1;
    THOUGHT_IDX = (THOUGHT_IDX - 1 + n) % n;
    renderThoughtStream(true);
  });
  document.getElementById('tcNext')?.addEventListener('click', () => {
    const n = (STATE?.thought_stream || []).length || 1;
    THOUGHT_IDX = (THOUGHT_IDX + 1) % n;
    renderThoughtStream(true);
  });
  document.getElementById('tcPause')?.addEventListener('click', () => {
    THOUGHT_PAUSED = !THOUGHT_PAUSED;
    renderThoughtStream(false);
  });

  document.addEventListener('tracelite:language', () => renderAll());

  // Live 1-second sync heartbeat + 9-second auto-rotating thought stream
  setInterval(() => {
    NEXT_SYNC_SEC = NEXT_SYNC_SEC > 1 ? NEXT_SYNC_SEC - 1 : 90;
    const el = document.getElementById('countdownVal');
    if (el) el.textContent = `${NEXT_SYNC_SEC}s`;
  }, 1000);

  AUTO_ROTATE_TIMER = setInterval(() => {
    if (THOUGHT_PAUSED || !STATE || !(STATE.thought_stream || []).length) return;
    THOUGHT_IDX = (THOUGHT_IDX + 1) % STATE.thought_stream.length;
    renderThoughtStream(true);
  }, 9000);

  loadLiveState();
  setInterval(loadLiveState, 90000);
})();
