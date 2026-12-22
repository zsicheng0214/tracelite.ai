// Snapshots are ordered newest first. Source and test lines follow the same order.
const DB = {
  "sha": [
    "fb67807dd6ad0ad90fe121f5bdd81191186ff93b",
    "c876ffa1c98fa900c92115d066937f8ab31f417e",
    "bb11d60a87aa10749f440b321a25114811370874"
  ],
  "defaults": {
    "mutator": "split_freeze",
    "judge": "harbor_test",
    "runner": "harbor",
    "curator": "pass_filter",
    "trainer": "noop",
    "gate": "holdout",
    "advisor": "deficit_weighted",
    "benchmark": "harbor",
    "comparator": "paired_bootstrap",
    "engine": "default"
  },
  "entries": {
    "benchmark.harbor": {
      "path": "src/atoll/benchmarks/harbor.py",
      "line": [
        58,
        58,
        58
      ],
      "cls": "HarborBenchmarkAdapter",
      "info": [
        [
          "Harbor 接入",
          "把 Harbor 任务目录转换为统一任务清单。",
          "任务目录和可选的基准说明文件。",
          [
            "发现可用任务。",
            "读取题面与任务元信息。",
            "构造任务标识和分组。"
          ],
          "交给引擎划分数据的 TaskSpec 列表。",
          "通用 Harbor 配置使用此适配器。任务由 runner.harbor 执行，模型训练需要另配 R5。"
        ],
        [
          "Harbor tasks",
          "Read Harbor tasks and their optional benchmark metadata.",
          "Task directory and optional benchmark description.",
          [
            "Discover task folders.",
            "Read instructions and metadata.",
            "Keep task identities and grouping fields."
          ],
          "Task specifications for the engine.",
          "Pair with the Harbor runner to collect interactive trajectories. Weight updates require a separate trainer."
        ]
      ],
      "args": [
        [
          "contrast_group_key",
          "pair_id"
        ],
        [
          "contrast_role_key",
          "cell"
        ]
      ],
      "yaml": "benchmark:\n  adapter: harbor\n  source: ./tasks\n  params:\n    contrast_group_key: pair_id\n    contrast_role_key: cell",
      "tests": [
        [
          "test_harbor_single_cell_load_and_frozen_split",
          "tests/test_harbor_adapter.py",
          34
        ],
        [
          "test_harbor_single_cell_load_and_frozen_split",
          "tests/test_harbor_adapter.py",
          34
        ],
        [
          "test_harbor_single_cell_load_and_frozen_split",
          "tests/test_harbor_adapter.py",
          34
        ]
      ]
    },
    "benchmark.envarena": {
      "path": "src/atoll/benchmarks/envarena.py",
      "line": [
        24,
        24,
        24
      ],
      "cls": "EnvArenaAdapter",
      "info": [
        [
          "配对接入",
          "读取环境中成对的 Base 和 Target 任务。",
          "包含 task.json 的成对任务目录。",
          [
            "解析任务定义。",
            "关联对照组与目标组。",
            "保留角色和分组信息。"
          ],
          "带配对角色的任务列表。",
          "适合同时关注目标能力进步和原有能力保持的实验。"
        ],
        [
          "Paired tasks",
          "Import paired base and target tasks from EnvArena.",
          "Folders containing task.json files.",
          [
            "Read task definitions.",
            "Match the two roles.",
            "Keep contrast group identifiers."
          ],
          "Grouped base and target task records.",
          "Use the role fields when an improvement on the target must also preserve baseline skills."
        ]
      ],
      "args": [
        [
          "contrast_group_key",
          "pair_id"
        ],
        [
          "contrast_role_key",
          "cell"
        ]
      ],
      "yaml": "benchmark:\n  adapter: envarena\n  source: ./tasks\n  params:\n    contrast_group_key: pair_id\n    contrast_role_key: cell",
      "tests": [
        [
          "test_envarena_adapter_loads_paired_task_json",
          "tests/test_harbor_adapter.py",
          153
        ],
        [
          "test_envarena_adapter_loads_paired_task_json",
          "tests/test_harbor_adapter.py",
          153
        ],
        [
          "test_envarena_adapter_loads_paired_task_json",
          "tests/test_harbor_adapter.py",
          153
        ]
      ]
    },
    "benchmark.qa": {
      "path": "src/atoll/benchmarks/qa.py",
      "line": [
        30,
        30,
        30
      ],
      "cls": "QABenchmarkAdapter",
      "info": [
        [
          "单轮接入",
          "读取单轮问答题，并隔离跨集合的重复问题。",
          "数据目录或能返回题目与划分信息的加载函数。",
          [
            "读取题面及元数据。",
            "检查重复问题和所属集合。",
            "生成统一任务清单。"
          ],
          "单轮任务及可用的固定划分。",
          "单卡 SuperGPQA 示例用该适配器加载题目，由 chat 调用指定的核验函数。加载函数与验证函数需要实验环境提供。"
        ],
        [
          "Question sets",
          "Load single-turn questions and check split overlap.",
          "A directory of questions or an importable loader.",
          [
            "Read questions and metadata.",
            "Check duplicates across splits.",
            "Map input fields to task specifications."
          ],
          "Questions and fixed split assignments.",
          "Supply a verifier to the chat runner for your dataset. The loader and verifier are separate interfaces."
        ]
      ],
      "args": [
        [
          "id_key",
          "task_id"
        ],
        [
          "prompt_key",
          "prompt"
        ],
        [
          "category_key",
          "category"
        ]
      ],
      "yaml": "benchmark:\n  adapter: qa\n  source: ./tasks\n  params:\n    id_key: task_id\n    prompt_key: prompt\n    category_key: category",
      "tests": [
        [
          "test_reasoning_set_is_fresh_disjoint_and_checked",
          "tests/test_agent_line.py",
          373
        ],
        [
          "test_loader_function_like_the_cluster_scripts",
          "tests/test_local_gpu.py",
          141
        ],
        [
          "test_loader_function_like_the_cluster_scripts",
          "tests/test_local_gpu.py",
          141
        ]
      ]
    },
    "mutator.split_freeze": {
      "path": "src/atoll/rings/mutators.py",
      "line": [
        100,
        100,
        100
      ],
      "cls": "SplitFreezeMutator",
      "info": [
        [
          "固定题池",
          "从已有的训练题中选题，保持留出集固定。",
          "训练题、上一轮的分组配额和题量上限。",
          [
            "引擎先按清单隔离留出题。",
            "按配额挑选已有训练题。",
            "引擎再核对任务编号和内容哈希。"
          ],
          "本代可供采样的训练任务批次。",
          "适合还有大量原题未解的阶段。训练预算为 0 表示使用全部训练任务。可选的 final 集另行配置，默认比例为 0。"
        ],
        [
          "Fixed pool",
          "Select existing training tasks while keeping held-out tasks fixed.",
          "Training seeds, slice quotas and a task budget.",
          [
            "The engine separates held-out tasks.",
            "Sample from the existing pool by quota.",
            "Check identifiers and content hashes at the engine boundary."
          ],
          "A batch of training tasks.",
          "A zero training budget means all available training tasks. A sealed final split is optional and defaults to zero."
        ]
      ],
      "args": [
        [
          "base_seed",
          "2026"
        ]
      ],
      "yaml": "rings:\n  mutator:\n    plugin: split_freeze\n    params:\n      base_seed: 2026",
      "tests": [
        [
          "test_ring1_hard_blocks_heldout_leakage",
          "tests/test_e2e_loop.py",
          117
        ],
        [
          "test_ring1_hard_blocks_heldout_leakage",
          "tests/test_e2e_loop.py",
          117
        ],
        [
          "test_ring1_hard_blocks_heldout_leakage",
          "tests/test_e2e_loop.py",
          117
        ]
      ]
    },
    "mutator.template_perturb": {
      "path": "src/atoll/rings/mutators.py",
      "line": [
        167,
        167,
        167
      ],
      "cls": "TemplatePerturbMutator",
      "info": [
        [
          "模板变体",
          "从已有 Harbor 训练题生成参数变体。",
          "可变换的训练任务、重点分组与预算。",
          [
            "挑选目标训练题。",
            "替换模板参数或表面内容。",
            "写入新任务，交给引擎检查边界。"
          ],
          "含来源信息的训练题变体。",
          "适合测试特定机制在不同表述下的稳定性。改动模板后仍需核对题意与测试是否一致。"
        ],
        [
          "Template variants",
          "Vary template fields in Harbor training tasks.",
          "Training tasks, target slices and a budget.",
          [
            "Select source tasks.",
            "Apply substitutions to allowed files.",
            "Write task variants for boundary checks."
          ],
          "Training variants with their source information.",
          "Check that changed instructions and tests still agree after substitution."
        ]
      ],
      "args": [
        [
          "base_seed",
          "2026"
        ],
        [
          "mutate_files",
          "null"
        ],
        [
          "replacements",
          "null"
        ]
      ],
      "yaml": "rings:\n  mutator:\n    plugin: template_perturb\n    params:\n      base_seed: 2026",
      "tests": [
        [
          "test_plan_cannot_swap_the_oneshot_task_writer",
          "tests/test_eval_path_lock.py",
          133
        ],
        [
          "test_plan_cannot_swap_the_oneshot_task_writer",
          "tests/test_eval_path_lock.py",
          133
        ],
        [
          "test_plan_cannot_swap_the_oneshot_task_writer",
          "tests/test_eval_path_lock.py",
          133
        ]
      ]
    },
    "mutator.harbor_synth": {
      "path": "src/atoll/rings/synthesizer.py",
      "line": [
        328,
        328,
        328
      ],
      "cls": "HarborSynthesizerMutator",
      "info": [
        [
          "容器造题",
          "按薄弱能力生成新的 Harbor 任务。",
          "弱项描述、任务生成配置和冻结题库。",
          [
            "生成题面、环境、测试与解法。",
            "与传入的冻结题库比对近似题。",
            "启用容器检查时验证空解失败、参考解通过。"
          ],
          "通过任务检查的 Harbor 训练题。",
          "适合原题池接近饱和的场景。两次环境检查验证题目可判分。防重覆盖范围取决于实际传入的冻结题。"
        ],
        [
          "Harbor synthesis",
          "Generate new Harbor tasks for weak skill areas.",
          "Weaknesses, generator settings and reference tasks.",
          [
            "Generate instructions, tests and a solution.",
            "Compare against supplied frozen tasks.",
            "When enabled, check that the empty attempt fails and the reference passes in Docker."
          ],
          "Validated Harbor tasks.",
          "Environment checks measure whether a task is gradable. Similarity checks only cover the supplied reference set."
        ]
      ],
      "args": [
        [
          "model",
          "Qwen4-35B-A3B"
        ],
        [
          "verify_in_docker",
          "true"
        ],
        [
          "max_workers",
          "4"
        ],
        [
          "temperature",
          "0.85"
        ]
      ],
      "yaml": "rings:\n  mutator:\n    plugin: harbor_synth\n    params:\n      model: Qwen4-35B-A3B\n      verify_in_docker: true\n      max_workers: 4\n      temperature: 0.85",
      "tests": [
        [
          "test_registry_lists_and_describes_level3_plugins_with_locked_gate",
          "tests/test_level3_dynamic_plugins.py",
          27
        ],
        [
          "test_registry_lists_and_describes_level3_plugins_with_locked_gate",
          "tests/test_level3_dynamic_plugins.py",
          27
        ],
        [
          "test_registry_lists_and_describes_level3_plugins_with_locked_gate",
          "tests/test_level3_dynamic_plugins.py",
          27
        ]
      ]
    },
    "mutator.verifiable_problem_synth": {
      "path": "src/atoll/rings/verifiable_synth.py",
      "line": [
        34,
        34,
        34
      ],
      "cls": "VerifiableProblemSynthMutator",
      "info": [
        [
          "可验造题",
          "用参数化规则生成可自动评分的训练题。",
          "领域列表、生成数量和用于比对的冻结题。",
          [
            "按模板抽取数学或指令约束参数。",
            "生成题面及确定性的判分信息。",
            "用 LeakageGuard 排除命中的近似题。"
          ],
          "无需 Docker 的可验证训练任务。",
          "适合能自动构造答案或约束检查器的题型。须单独确认 frozen_tasks 已覆盖需保护的数据集。"
        ],
        [
          "Verifiable problems",
          "Generate questions with deterministic grading rules.",
          "Domains, target count and protected questions.",
          [
            "Choose math or instruction constraints.",
            "Generate a question and grading metadata.",
            "Reject near matches to the reference set."
          ],
          "Automatically gradable training tasks without Docker.",
          "Useful when a rule can generate both a question and a check. Verify that frozen_tasks covers the protected datasets."
        ]
      ],
      "args": [
        [
          "synth_count",
          "24"
        ],
        [
          "base_seed",
          "2026"
        ],
        [
          "max_ngram_jaccard",
          "0.35"
        ]
      ],
      "yaml": "rings:\n  mutator:\n    plugin: verifiable_problem_synth\n    params:\n      synth_count: 24\n      base_seed: 2026\n      max_ngram_jaccard: 0.35",
      "tests": [
        [
          "test_verifiable_problem_synth_and_leakage_guard",
          "tests/test_verifiable_synth.py",
          20
        ],
        [
          "test_verifiable_problem_synth_and_leakage_guard",
          "tests/test_verifiable_synth.py",
          20
        ],
        [
          "test_verifiable_problem_synth_and_leakage_guard",
          "tests/test_verifiable_synth.py",
          20
        ]
      ]
    },
    "mutator.zpd_curriculum": {
      "path": "src/atoll/rings/verifiable_synth.py",
      "line": [
        231,
        231,
        231
      ],
      "cls": "ZPDCurriculumMutator",
      "info": [
        [
          "难度排序",
          "优先训练已经偶尔能做对的题。",
          "现有训练题、历史通过率和难度区间。",
          [
            "读取每题历史表现。",
            "优先分配给落在可学习区间的题。",
            "按训练预算选出本轮任务。"
          ],
          "按难度重新分配的训练批次。",
          "适合重复练习同一题池。该插件调整已有题的采样，新合成题的试做筛选由 zpd_calibrated_synth 处理。"
        ],
        [
          "Difficulty sampling",
          "Prioritize existing tasks near the model’s learning frontier.",
          "Tasks, observed pass rates and a target band.",
          [
            "Read per-task performance.",
            "Prioritize the target band.",
            "Select tasks within budget."
          ],
          "A difficulty-aware training batch.",
          "Use zpd_calibrated_synth to pilot newly generated questions instead."
        ]
      ],
      "args": [
        [
          "zpd_low",
          "0.1"
        ],
        [
          "zpd_high",
          "0.65"
        ],
        [
          "task_pass_rates",
          "null"
        ]
      ],
      "yaml": "rings:\n  mutator:\n    plugin: zpd_curriculum\n    params:\n      zpd_low: 0.1\n      zpd_high: 0.65",
      "tests": [
        [
          "test_zpd_curriculum_prioritizes_frontier_over_mastered",
          "tests/test_verifiable_synth.py",
          47
        ],
        [
          "test_zpd_curriculum_prioritizes_frontier_over_mastered",
          "tests/test_verifiable_synth.py",
          47
        ],
        [
          "test_zpd_curriculum_prioritizes_frontier_over_mastered",
          "tests/test_verifiable_synth.py",
          47
        ]
      ]
    },
    "mutator.failure_decomposer": {
      "path": "src/atoll/rings/advanced_mutators.py",
      "line": [
        430,
        430,
        430
      ],
      "cls": "FailureDecomposerMutator",
      "info": [
        [
          "难题拆解",
          "从失败任务构造更简单的练习与边界变体。",
          "训练种子题、目标题号和可用的失败归因。",
          [
            "优先处理计划指定的失败题。",
            "按错误原因拆出单项技能练习。",
            "改变边界条件，补充相近变体。"
          ],
          "原训练批次及新增的分解练习。",
          "多次尝试仍全错时，可在下一代计划中指定 decompose_task_ids 和 root_causes_by_task。计划没有指定时会从种子题选取。"
        ],
        [
          "Task decomposition",
          "Build simpler exercises and boundary cases from failures.",
          "Seed tasks, target IDs and optional diagnoses.",
          [
            "Pick the failures specified in the plan.",
            "Break the task into focused exercises.",
            "Construct related boundary cases."
          ],
          "A batch combining exercises and original tasks.",
          "The plan can supply decompose_task_ids and root_causes_by_task. Otherwise the mutator uses a subset of the seed batch."
        ]
      ],
      "args": [
        [
          "max_decomposed_per_parent",
          "2"
        ],
        [
          "max_ngram_jaccard",
          "0.35"
        ],
        [
          "base_seed",
          "2026"
        ]
      ],
      "yaml": "rings:\n  mutator:\n    plugin: failure_decomposer\n    params:\n      max_decomposed_per_parent: 2\n      max_ngram_jaccard: 0.35\n      base_seed: 2026",
      "tests": [
        [
          "test_ring1_failure_decomposer_and_zpd_calibration_gate",
          "tests/test_attribution_repair_mutators.py",
          366
        ],
        [
          "test_ring1_failure_decomposer_and_zpd_calibration_gate",
          "tests/test_attribution_repair_mutators.py",
          366
        ],
        [
          "test_ring1_failure_decomposer_and_zpd_calibration_gate",
          "tests/test_attribution_repair_mutators.py",
          366
        ]
      ]
    },
    "mutator.exec_code_synth": {
      "path": "src/atoll/rings/advanced_mutators.py",
      "line": [
        106,
        106,
        106
      ],
      "cls": "ExecCodeTaskSynthMutator",
      "info": [
        [
          "代码造题",
          "生成带单元测试的 Python 算法题。",
          "题型、生成数量与冻结任务。",
          [
            "构造输入、测试用例和参考程序。",
            "在子进程检查空解失败、参考解通过。",
            "排除与已加载的冻结题近似的候选。"
          ],
          "可执行的代码练习和各项过滤计数。",
          "适合需要客观测试的编程任务。EMPTY_FAIL 与 SOLVE_PASS 检验题目本身，LeakageGuard 只检查传入的对照题库。"
        ],
        [
          "Executable problems",
          "Generate Python tasks backed by runnable tests.",
          "Problem families, count and frozen references.",
          [
            "Build tests and reference programs.",
            "Run empty and reference attempts in subprocesses.",
            "Filter near duplicates against the loaded references."
          ],
          "Executable exercises and filtering statistics.",
          "The mechanical checks measure task quality. LeakageGuard only covers the supplied frozen tasks."
        ]
      ],
      "args": [
        [
          "synth_count",
          "12"
        ],
        [
          "verify_timeout_sec",
          "5.0"
        ],
        [
          "max_ngram_jaccard",
          "0.35"
        ]
      ],
      "yaml": "rings:\n  mutator:\n    plugin: exec_code_synth\n    params:\n      synth_count: 12\n      verify_timeout_sec: 5.0\n      max_ngram_jaccard: 0.35",
      "tests": [
        [
          "test_ring1_exec_code_synth_three_lock_mechanical_and_leakage_guard",
          "tests/test_attribution_repair_mutators.py",
          343
        ],
        [
          "test_ring1_exec_code_synth_three_lock_mechanical_and_leakage_guard",
          "tests/test_attribution_repair_mutators.py",
          343
        ],
        [
          "test_ring1_exec_code_synth_three_lock_mechanical_and_leakage_guard",
          "tests/test_attribution_repair_mutators.py",
          343
        ]
      ]
    },
    "mutator.zpd_calibrated_synth": {
      "path": "src/atoll/rings/advanced_mutators.py",
      "line": [
        714,
        714,
        714
      ],
      "cls": "ZPDCalibratedSynthMutator",
      "info": [
        [
          "试做筛题",
          "先生成候选题，再按试做通过率筛选。",
          "内部出题器、已知通过率或试做评估器。",
          [
            "内部出题器先扩大候选池。",
            "已评分题默认保留通过率 15% 至 75% 的题。",
            "记录未评分题与筛空时的回退。"
          ],
          "筛选后的题目和难度校准报告。",
          "内部默认使用 exec_code_synth。没有试做分数的题会保留并计数。全部被筛掉时默认从原候选回退，不能据此认定所有题都达到了目标区间。"
        ],
        [
          "Pilot calibration",
          "Filter generated exercises by measured pilot pass rate.",
          "An inner generator and either known rates or a pilot evaluator.",
          [
            "Generate a larger candidate batch.",
            "Keep scored tasks in the target band.",
            "Report missing rates and any fallback."
          ],
          "A filtered batch with a calibration report.",
          "Unscored tasks are retained. An empty result can trigger a fallback. The default inner generator is exec_code_synth."
        ]
      ],
      "args": [
        [
          "zpd_low",
          "0.15"
        ],
        [
          "zpd_high",
          "0.75"
        ],
        [
          "fallback_keep_if_empty",
          "true"
        ]
      ],
      "yaml": "rings:\n  mutator:\n    plugin: zpd_calibrated_synth\n    params:\n      zpd_low: 0.15\n      zpd_high: 0.75\n      fallback_keep_if_empty: true",
      "tests": [
        [
          "test_ring1_failure_decomposer_and_zpd_calibration_gate",
          "tests/test_attribution_repair_mutators.py",
          366
        ],
        [
          "test_ring1_failure_decomposer_and_zpd_calibration_gate",
          "tests/test_attribution_repair_mutators.py",
          366
        ],
        [
          "test_ring1_failure_decomposer_and_zpd_calibration_gate",
          "tests/test_attribution_repair_mutators.py",
          366
        ]
      ]
    },
    "judge.harbor_test": {
      "path": "src/atoll/rings/judges.py",
      "line": [
        16,
        16,
        16
      ],
      "cls": "HarborTestJudge",
      "info": [
        [
          "结果判定",
          "把运行器给出的验证结果转为统一判定。",
          "任务与每次尝试的得分、错误及运行状态。",
          [
            "区分无效运行与模型解题失败。",
            "读取验证结果，判定是否通过。",
            "把结果与对应轨迹关联。"
          ],
          "每次尝试的有效性、分数和通过标记。",
          "适合已有明确判分器的任务。在单卡示例中，chat 已用指定验证函数检查答案，这里负责统一判定。"
        ],
        [
          "Outcome judge",
          "Normalize runner scores into valid pass or fail decisions.",
          "Task, attempt, score and execution status.",
          [
            "Separate invalid runs from task failures.",
            "Check the outcome threshold.",
            "Associate each verdict with its attempt."
          ],
          "Validity, score and pass flag per attempt.",
          "In QA runs the chat verifier has already checked the answer. This judge normalizes that result."
        ]
      ],
      "args": [
        [
          "pass_threshold",
          "1.0"
        ],
        [
          "expect_reasoning",
          "false"
        ],
        [
          "min_reasoning_chars",
          "20"
        ]
      ],
      "yaml": "rings:\n  judge:\n    plugin: harbor_test\n    params:\n      pass_threshold: 1.0\n      expect_reasoning: false\n      min_reasoning_chars: 20",
      "tests": [
        [
          "test_patched_evaluation_code_stops_the_run",
          "tests/test_eval_path_lock.py",
          157
        ],
        [
          "test_patched_evaluation_code_stops_the_run",
          "tests/test_eval_path_lock.py",
          157
        ],
        [
          "test_patched_evaluation_code_stops_the_run",
          "tests/test_eval_path_lock.py",
          157
        ]
      ]
    },
    "judge.forensics": {
      "path": "src/atoll/rings/judges.py",
      "line": [
        116,
        116,
        116
      ],
      "cls": "ForensicsJudge",
      "info": [
        [
          "行为分析",
          "在基础判分上补充行为证据。",
          "动作序列、推理内容、执行结果和基础得分。",
          [
            "保留原有判定。",
            "识别早期试探、自检或推理异常。",
            "把过程标签附到本次判定。"
          ],
          "带行为标签的判定记录。",
          "适合多轮智能体任务。行为标签帮助追查失败，不能替代测试给出的通过结果。"
        ],
        [
          "Process evidence",
          "Add behavioral signals to the outcome of each attempt.",
          "Actions, reasoning and verification results.",
          [
            "Retain the base outcome.",
            "Look for probing, verification and reasoning gaps.",
            "Attach behavioral evidence."
          ],
          "Verdicts with process tags.",
          "Process signals help investigate failures. The task verifier still determines whether the task passed."
        ]
      ],
      "args": [
        [
          "pass_threshold",
          "1.0"
        ],
        [
          "early_window",
          "3"
        ],
        [
          "strict_outcome_only",
          "false"
        ]
      ],
      "yaml": "rings:\n  judge:\n    plugin: forensics\n    params:\n      pass_threshold: 1.0\n      early_window: 3\n      strict_outcome_only: false",
      "tests": [
        [
          "test_ring2_forensics_bounded_reward_and_thinking_collapse",
          "tests/test_rings_and_guards.py",
          70
        ],
        [
          "test_ring2_forensics_bounded_reward_and_thinking_collapse",
          "tests/test_rings_and_guards.py",
          70
        ],
        [
          "test_ring2_forensics_bounded_reward_and_thinking_collapse",
          "tests/test_rings_and_guards.py",
          70
        ]
      ]
    },
    "judge.failure_attribution": {
      "path": "src/atoll/rings/attribution.py",
      "line": [
        115,
        115,
        115
      ],
      "cls": "FailureAttributionJudge",
      "info": [
        [
          "失败归因",
          "根据轨迹证据定位最早可疑错误。",
          "执行轨迹、错误信息与验证结果。",
          [
            "区分环境异常和解题失败。",
            "定位可疑步骤和消息下标。",
            "汇总证据、置信度与建议的修复方式。"
          ],
          "带归因的判定，可供修复和下轮拆题。",
          "当失败可定位时更有用。分支修复器可内部调用同类判题器。主流程产生的归因若要影响下一代，需要计划显式使用这些信号。"
        ],
        [
          "Error attribution",
          "Locate the earliest suspected failure and suggest a repair.",
          "Trajectory, execution errors and verification evidence.",
          [
            "Separate infrastructure issues.",
            "Locate a likely step and message index.",
            "Summarize evidence and propose a repair strategy."
          ],
          "An attributed verdict for repair or later decomposition.",
          "A repair wrapper can invoke this judge during sampling. A later plan must explicitly use the evidence to influence task generation."
        ]
      ],
      "args": [
        [
          "pass_threshold",
          "1.0"
        ],
        [
          "min_prefix_steps_for_branch",
          "1"
        ],
        [
          "expect_reasoning",
          "false"
        ]
      ],
      "yaml": "rings:\n  judge:\n    plugin: failure_attribution\n    params:\n      pass_threshold: 1.0\n      min_prefix_steps_for_branch: 1\n      expect_reasoning: false\neval:\n  judge: harbor_test\n  runner: harbor",
      "tests": [
        [
          "test_ring2_failure_attribution_multi_turn_step_localization_and_loop",
          "tests/test_attribution_repair_mutators.py",
          93
        ],
        [
          "test_ring2_failure_attribution_multi_turn_step_localization_and_loop",
          "tests/test_attribution_repair_mutators.py",
          93
        ],
        [
          "test_ring2_failure_attribution_multi_turn_step_localization_and_loop",
          "tests/test_attribution_repair_mutators.py",
          93
        ]
      ]
    },
    "judge.holmes_attribution": {
      "path": "src/atoll/rings/holmes.py",
      "line": [
        15,
        15,
        0
      ],
      "cls": "HolmesFailureAttributionJudge",
      "info": [
        [
          "公开观测",
          "Holmes 为有效训练失败选择一个可公开的调查问题。",
          "同一训练题与轨迹、当时可见的观测和可选记录。",
          [
            "先核对与开局状态和预算匹配的观测记录。",
            "再看首个只读回合，无匹配则回到公开题面。",
            "只传一个问题，诊断和原始命令留在训练侧。"
          ],
          "一条提问建议与独立的建议位置，供修复器使用。",
          "仅对题号匹配、有效且失败的训练轨迹提供归因。继承的置信度描述错误诊断，无法表示采用这条建议能提高多少通过率。该插件本身无需调用语言模型。"
        ],
        [
          "Holmes attribution",
          "Choose one public observation question for a failed training attempt.",
          "Matching training task and trajectory with optional opening receipts.",
          [
            "Check receipts against the initial state and budget.",
            "Try the first read-only turn, then the public task.",
            "Pass only a question to the solver."
          ],
          "One question and a proposed intervention position.",
          "The diagnostic confidence is not an estimate of the benefit of asking. Holmes itself makes no language model calls."
        ]
      ],
      "args": [
        [
          "min_prefix_steps_for_branch",
          "1"
        ],
        [
          "expect_reasoning",
          "false"
        ],
        [
          "mirrors",
          "null"
        ],
        [
          "catalogs",
          "null"
        ]
      ],
      "yaml": "rings:\n  judge:\n    plugin: holmes_attribution\n    params:\n      min_prefix_steps_for_branch: 1\n      expect_reasoning: false\neval:\n  judge: harbor_test\n  runner: harbor",
      "tests": [
        [
          "test_optional_native_subclass_preserves_score_and_separates_proposal_from_diagnosis",
          "tests/test_holmes.py",
          69
        ],
        [
          "test_optional_native_subclass_preserves_score_and_separates_proposal_from_diagnosis",
          "tests/test_holmes.py",
          69
        ],
        null
      ]
    },
    "runner.harbor": {
      "path": "src/atoll/rings/runners.py",
      "line": [
        259,
        227,
        227
      ],
      "cls": "HarborRunner",
      "info": [
        [
          "环境执行",
          "调用 Harbor 运行智能体，或读取已有任务记录。",
          "Harbor 任务、模型检查点和采样策略。",
          [
            "按配置调度智能体与环境。",
            "收集动作、观测和测试结果。",
            "转换为统一的轨迹格式。"
          ],
          "每次尝试的完整轨迹与环境状态。",
          "适合需要终端、文件或多步交互的任务。benchmark.harbor 负责读题，runner.harbor 负责执行。"
        ],
        [
          "Harbor execution",
          "Run the Harbor CLI or import an existing job.",
          "Tasks, checkpoint and sampling policy.",
          [
            "Configure the agent and environment.",
            "Collect actions, observations and verification.",
            "Normalize each attempt."
          ],
          "Interactive trajectories with environment status.",
          "The benchmark adapter loads the tasks. This runner executes them."
        ]
      ],
      "args": [
        [
          "agent",
          "terminus-2"
        ],
        [
          "environment_type",
          "docker"
        ],
        [
          "concurrency",
          "null"
        ],
        [
          "max_error_share",
          "null"
        ]
      ],
      "yaml": "rings:\n  runner:\n    plugin: harbor\n    params:\n      agent: terminus-2\n      environment_type: docker",
      "tests": [
        [
          "test_harbor_runner_keeps_candidate_baseline_and_repeats_apart",
          "tests/test_stats_final_noise.py",
          290
        ],
        [
          "test_harbor_runner_keeps_candidate_baseline_and_repeats_apart",
          "tests/test_stats_final_noise.py",
          290
        ],
        [
          "test_harbor_runner_keeps_candidate_baseline_and_repeats_apart",
          "tests/test_stats_final_noise.py",
          290
        ]
      ]
    },
    "runner.mock": {
      "path": "src/atoll/rings/runners.py",
      "line": [
        423,
        356,
        356
      ],
      "cls": "MockRunner",
      "info": [
        [
          "模拟运行",
          "用确定性的模拟结果检查整条流程能否运行。",
          "任务清单、代次与模拟配置。",
          [
            "按模拟规则产生尝试。",
            "填入轨迹及验证字段。",
            "按统一接口返回。"
          ],
          "供接口测试使用的模拟轨迹。",
          "适合开发和持续集成。它不测量模型的解题能力。"
        ],
        [
          "Simulation",
          "Simulate trajectories to test the control flow.",
          "Tasks, generation and simulation settings.",
          [
            "Generate seeded attempts.",
            "Fill trajectory and verification fields.",
            "Return records through the runner interface."
          ],
          "Simulated attempts for interface checks.",
          "Never report these results as measured model performance."
        ]
      ],
      "args": [
        [
          "base_pass_prob",
          "0.35"
        ],
        [
          "gen_gain_per_step",
          "0.2"
        ],
        [
          "seed",
          "7"
        ]
      ],
      "yaml": "rings:\n  runner:\n    plugin: mock\n    params:\n      base_pass_prob: 0.35\n      gen_gain_per_step: 0.2\n      seed: 7",
      "tests": [
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ],
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ],
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ]
      ]
    },
    "runner.chat": {
      "path": "src/atoll/rings/chat_runner.py",
      "line": [
        25,
        25,
        25
      ],
      "cls": "ChatRunner",
      "info": [
        [
          "对话采样",
          "让模型回答单轮问题，再调用指定的验证函数。",
          "题面、模型服务、生成预算和验证函数。",
          [
            "按所处阶段选择生成预算。",
            "收集推理、最终回答与停止原因。",
            "空回答判失败，丢弃可能含答案的验证细节。"
          ],
          "含得分和完成状态的单轮回答记录。",
          "适合 QA。单卡示例在训练时使用 8,192 和 4,096 两档输出上限，评测上限为 8,192。模型服务的上下文总长度另行设置。"
        ],
        [
          "Chat sampling",
          "Sample one-turn answers and run a task-specific verifier.",
          "Question, model service, token budgets and verifier.",
          [
            "Choose the generation budget.",
            "Capture the answer and stop reason.",
            "Reject empty answers and omit verifier details that could reveal a solution."
          ],
          "Answers with scores and completion metadata.",
          "The SuperGPQA example uses training limits of 8,192 and 4,096 tokens and an evaluation limit of 8,192. Context length is configured separately."
        ]
      ],
      "args": [
        [
          "verifier",
          "atoll.rings.chat_runner:boxed_answer"
        ],
        [
          "max_tokens",
          "8192"
        ],
        [
          "train_max_tokens",
          "null"
        ],
        [
          "concurrency",
          "24"
        ]
      ],
      "yaml": "rings:\n  runner:\n    plugin: chat\n    params:\n      verifier: atoll.rings.chat_runner:boxed_answer\n      max_tokens: 8192\n      concurrency: 24\n      train_max_tokens:\n      - 8192\n      - 4096",
      "tests": [
        [
          "test_answers_are_scored_and_cut_off_ones_never_pass",
          "tests/test_local_gpu.py",
          177
        ],
        [
          "test_answers_are_scored_and_cut_off_ones_never_pass",
          "tests/test_local_gpu.py",
          168
        ],
        [
          "test_answers_are_scored_and_cut_off_ones_never_pass",
          "tests/test_local_gpu.py",
          168
        ]
      ]
    },
    "runner.branch_repair_reroll": {
      "path": "src/atoll/rings/repair_runner.py",
      "line": [
        93,
        93,
        87
      ],
      "cls": "BranchRepairRerollRunner",
      "info": [
        [
          "分支修复",
          "对这一轮一次都没答对的训练题追加修复。",
          "基础采样器、初次尝试、错误位置和修复预算。",
          [
            "先跑基础采样，内部判分并找出全错题。",
            "有分支求解器时可从出错前的前缀续写。",
            "否则带反馈重试，记录修复来源。"
          ],
          "原轨迹和新增的修复轨迹，一起交给判题器。",
          "默认仅启用 train。它包装 base_runner，内部先用归因判题器判断是否值得修复。主流程 R2 随后统一复判，R4 可用父子轨迹构造偏好对。"
        ],
        [
          "Branch repair",
          "Retry training tasks with no successful attempts.",
          "Base runner, attempts, attribution and retry limits.",
          [
            "Score initial attempts and identify unsolved tasks.",
            "Resume a prefix when supported.",
            "Otherwise retry with feedback and track the parent."
          ],
          "Original and repaired attempts for scoring.",
          "The default split is train. A branch solver must restore the prefix, state and budget for a valid continuation."
        ]
      ],
      "args": [
        [
          "base_runner",
          "null"
        ],
        [
          "max_repair_attempts",
          "2"
        ],
        [
          "branch_k",
          "2"
        ],
        [
          "max_repair_tasks",
          "24"
        ],
        [
          "repair_temperature",
          "0.8"
        ]
      ],
      "yaml": "rings:\n  runner:\n    plugin: branch_repair_reroll\n    params:\n      max_repair_attempts: 1\n      branch_k: 1\n      max_repair_tasks: 24\n      repair_temperature: 0.8\n      base_runner: harbor\neval:\n  judge: harbor_test\n  runner: harbor",
      "tests": [
        [
          "test_ring3_branch_repair_and_ring4_step_level_dpo_end_to_end",
          "tests/test_attribution_repair_mutators.py",
          190
        ],
        [
          "test_ring3_branch_repair_and_ring4_step_level_dpo_end_to_end",
          "tests/test_attribution_repair_mutators.py",
          190
        ],
        [
          "test_ring3_branch_repair_and_ring4_step_level_dpo_end_to_end",
          "tests/test_attribution_repair_mutators.py",
          190
        ]
      ]
    },
    "curator.pass_filter": {
      "path": "src/atoll/rings/curators.py",
      "line": [
        75,
        75,
        75
      ],
      "cls": "PassFilterCurator",
      "info": [
        [
          "通过筛选",
          "从验证通过的回答中选示范，按同题构造偏好对。",
          "轨迹、判定、代际回放池和筛选计划。",
          [
            "过滤无效记录，去重并限制每题数量。",
            "将通过的回答转成 SFT 示范。",
            "匹配同题负例，按配额回放旧样本。"
          ],
          "监督样本、偏好对和可回放的正例。",
          "适合建立筛选基线。失败轨迹可以成为负例，存在有效正例时才能做常规的同题偏好配对。"
        ],
        [
          "Verified answers",
          "Turn passes into demonstrations and pair answers by task.",
          "Attempts, verdicts, replay pool and plan.",
          [
            "Drop invalid and duplicate records.",
            "Keep positive demonstrations.",
            "Match negatives and mix in replay examples."
          ],
          "SFT data, DPO pairs and reusable positives.",
          "A failure can serve as a negative when a valid positive exists for the same task."
        ]
      ],
      "args": [
        [
          "cross_gen_replay_ratio",
          "0.25"
        ],
        [
          "max_per_task",
          "2"
        ],
        [
          "seed",
          "42"
        ]
      ],
      "yaml": "rings:\n  curator:\n    plugin: pass_filter\n    params:\n      cross_gen_replay_ratio: 0.25\n      max_per_task: 2\n      seed: 42",
      "tests": [
        [
          "test_every_curator_trains_under_the_prompt_the_student_is_tested_with",
          "tests/test_local_gpu.py",
          316
        ],
        [
          "test_picking_existing_plugins_is_not_authorship",
          "tests/test_mentor_scaffold.py",
          218
        ],
        [
          "test_picking_existing_plugins_is_not_authorship",
          "tests/test_mentor_scaffold.py",
          218
        ]
      ]
    },
    "curator.shortest_correct": {
      "path": "src/atoll/rings/curators.py",
      "line": [
        242,
        0,
        0
      ],
      "cls": "ShortestCorrectCurator",
      "info": [
        [
          "最短正确解",
          "每题优先保留最短的正确回答，配对最长的错误回答。",
          "同题的回答、通过标记与生成 token 数。",
          [
            "按长度给正确回答升序排序，错误回答降序排序。",
            "沿用基础筛选器的有效性检查和去重。",
            "默认每题保留一个正例，与符合条件的长负例配对。"
          ],
          "最短正确示范、偏好对与可回放的正例。",
          "新版 SuperGPQA 单卡练习的人工对照。偏好短解可能减少截断，评估时要同时查看不同生成预算下的正确率。"
        ],
        [
          "Shortest correct",
          "Pair the shortest correct answer with the longest failure.",
          "Answers, pass flags and completion token counts.",
          [
            "Sort passes shortest first and failures longest first.",
            "Apply validity and duplicate checks.",
            "By default keep one positive for each task and pair it with an eligible failure."
          ],
          "Short demonstrations and same-task preferences.",
          "This is the human recipe in the current SuperGPQA example. Check performance across output limits to separate completion effects from reasoning gains."
        ]
      ],
      "args": [
        [
          "max_per_task",
          "1"
        ],
        [
          "seed",
          "42"
        ],
        [
          "cross_gen_replay_ratio",
          "0.25"
        ]
      ],
      "yaml": "rings:\n  curator:\n    plugin: shortest_correct\n    params:\n      max_per_task: 1\n      seed: 42\n      cross_gen_replay_ratio: 0.25",
      "tests": [
        [
          "test_the_human_recipe_of_the_example_trains_on_plain_answers",
          "tests/test_local_gpu.py",
          298
        ],
        null,
        null
      ]
    },
    "curator.selfplay_dehint": {
      "path": "src/atoll/rings/curators.py",
      "line": [
        261,
        240,
        240
      ],
      "cls": "SelfPlayDeHintCurator",
      "info": [
        [
          "去除提示",
          "把借助提示完成的解法还原成无提示训练样本。",
          "带提示的轨迹、原始提示词和验证结果。",
          [
            "筛出完成且通过的回答。",
            "将额外提示还原为原始上下文。",
            "按配置检查正负例的推理内容。"
          ],
          "去提示后的 SFT 示例和同题 DPO 对。",
          "适合把带提示的自我练习转为直接解题训练。去提示不保证模型已经可以独立完成，需另做无提示评测。"
        ],
        [
          "Remove hints",
          "Strip extra scaffolding from successful demonstrations.",
          "Prompted attempts, bare prompt and verification.",
          [
            "Find eligible passes.",
            "Restore the bare context.",
            "Check reasoning on both sides as configured."
          ],
          "De-scaffolded examples and preference pairs.",
          "Evaluate again without hints to test independent completion."
        ]
      ],
      "args": [
        [
          "require_matched_reasoning",
          "true"
        ],
        [
          "min_reasoning_chars",
          "100"
        ],
        [
          "max_per_task",
          "2"
        ]
      ],
      "yaml": "rings:\n  curator:\n    plugin: selfplay_dehint\n    params:\n      require_matched_reasoning: true\n      min_reasoning_chars: 100\n      max_per_task: 2",
      "tests": [
        [
          "test_ring4_selfplay_dehint_strips_p1_and_enforces_matched_reasoning",
          "tests/test_rings_and_guards.py",
          94
        ],
        [
          "test_ring4_selfplay_dehint_strips_p1_and_enforces_matched_reasoning",
          "tests/test_rings_and_guards.py",
          94
        ],
        [
          "test_ring4_selfplay_dehint_strips_p1_and_enforces_matched_reasoning",
          "tests/test_rings_and_guards.py",
          94
        ]
      ]
    },
    "curator.cot_balanced_replay": {
      "path": "src/atoll/rings/curators.py",
      "line": [
        332,
        307,
        307
      ],
      "cls": "CoTBalancedReplayCurator",
      "info": [
        [
          "跨代回放",
          "复用旧代正例，按推理内容筛选配对。",
          "本代轨迹、验证结果和旧代正例池。",
          [
            "继承去提示和推理内容检查。",
            "限制同题保留量，混入旧代正例。",
            "按相同题目构造偏好对。"
          ],
          "含回放示范的数据集和同题偏好对。",
          "插件声明推理长度比下限为 0.80，但当前继承的配对路径未使用这个字段。不能据此认定长度已平衡。默认回放参数为 0.45，计划可覆盖。"
        ],
        [
          "Cross-generation replay",
          "Replay older positives and check reasoning in preference pairs.",
          "Current trajectories and the previous positive pool.",
          [
            "Apply prompt and reasoning checks.",
            "Cap examples per task and mix earlier positives.",
            "Build same-task pairs."
          ],
          "Demonstrations with replay and preference data.",
          "A ratio of 0.80 is declared but unused in the inherited pairing path. The plan can override the replay ratio."
        ]
      ],
      "args": [
        [
          "cross_gen_replay_ratio",
          "0.45"
        ],
        [
          "max_per_task",
          "2"
        ],
        [
          "min_chosen_to_rejected_rchars_per_turn_ratio",
          "0.8"
        ]
      ],
      "yaml": "rings:\n  curator:\n    plugin: cot_balanced_replay\n    params:\n      cross_gen_replay_ratio: 0.45\n      max_per_task: 2\n      min_chosen_to_rejected_rchars_per_turn_ratio: 0.8",
      "tests": [
        [
          "test_engine_dynamic_swap_ring_plugin_and_constitutional_lock",
          "tests/test_level3_dynamic_plugins.py",
          213
        ],
        [
          "test_engine_dynamic_swap_ring_plugin_and_constitutional_lock",
          "tests/test_level3_dynamic_plugins.py",
          213
        ],
        [
          "test_engine_dynamic_swap_ring_plugin_and_constitutional_lock",
          "tests/test_level3_dynamic_plugins.py",
          213
        ]
      ]
    },
    "curator.overthink_cure_dpo": {
      "path": "src/atoll/rings/curators.py",
      "line": [
        353,
        328,
        328
      ],
      "cls": "OverthinkCureCurator",
      "info": [
        [
          "截断配对",
          "让模型比较完整解法和没能及时完成的尝试。",
          "同题的通过、答错和截断轨迹。",
          [
            "保留经验证的正例并去重。",
            "允许符合条件的截断回答成为负例。",
            "构造同题偏好对，混入历史示范。"
          ],
          "供 SFT 和 DPO 使用的两组样本。",
          "单卡示例用它作人工对照。它可能鼓励及时交付，区分能力提升与长度效应还要比较长预算下的表现。"
        ],
        [
          "Truncation negatives",
          "Compare complete solutions with unfinished attempts.",
          "Passing, wrong and truncated responses.",
          [
            "Deduplicate verified positives.",
            "Allow eligible truncated responses as negatives.",
            "Construct pairs and replay demonstrations."
          ],
          "Two training sets for SFT and DPO.",
          "A model may learn to finish earlier. Evaluate under longer budgets to check whether reasoning also improves."
        ]
      ],
      "args": [
        [
          "include_truncation_negatives",
          "true"
        ],
        [
          "cross_gen_replay_ratio",
          "0.5"
        ],
        [
          "max_per_task",
          "2"
        ]
      ],
      "yaml": "rings:\n  curator:\n    plugin: overthink_cure_dpo\n    params:\n      include_truncation_negatives: true\n      cross_gen_replay_ratio: 0.5\n      max_per_task: 2",
      "tests": [
        [
          "test_overthink_cure_curator_accepts_truncation_negatives",
          "tests/test_level3_dynamic_plugins.py",
          240
        ],
        [
          "test_overthink_cure_curator_accepts_truncation_negatives",
          "tests/test_level3_dynamic_plugins.py",
          240
        ],
        [
          "test_overthink_cure_curator_accepts_truncation_negatives",
          "tests/test_level3_dynamic_plugins.py",
          240
        ]
      ]
    },
    "curator.repair_dehint_step": {
      "path": "src/atoll/rings/repair_curator.py",
      "line": [
        87,
        87,
        87
      ],
      "cls": "RepairDeHintStepCurator",
      "info": [
        [
          "修复蒸馏",
          "把修复成功的轨迹转成无需反馈的示范。",
          "修复前后的轨迹、父子关系和验证结果。",
          [
            "移除修复反馈与可识别的错误回合。",
            "保留成功分支，检查共享前缀。",
            "前缀合格时按步骤配对，另可整段配对。"
          ],
          "去提示的示范和步骤级或整段偏好对。",
          "适合与 branch_repair_reroll 联用。成功修复是生成数据的条件之一，单独的无反馈评测才能说明权重是否吸收了纠错能力。"
        ],
        [
          "Repair distillation",
          "Convert successful repairs into feedback-free examples.",
          "Original attempts, repair branches and parent IDs.",
          [
            "Remove feedback and identifiable error turns.",
            "Check the shared prefix of successful branches.",
            "Build step-level or whole-trajectory pairs."
          ],
          "Clean demonstrations and preference pairs.",
          "Pair with branch_repair_reroll. A successful retry is useful training data. Verify transfer without feedback separately."
        ]
      ],
      "args": [
        [
          "min_step_dpo_prefix_len",
          "2"
        ],
        [
          "max_per_task",
          "2"
        ],
        [
          "require_matched_reasoning",
          "true"
        ],
        [
          "cross_gen_replay_ratio",
          "0.3"
        ]
      ],
      "yaml": "rings:\n  curator:\n    plugin: repair_dehint_step\n    params:\n      min_step_dpo_prefix_len: 2\n      max_per_task: 2\n      require_matched_reasoning: true\n      cross_gen_replay_ratio: 0.3",
      "tests": [
        [
          "test_real_repair_runner_and_curator_handoff",
          "tests/test_holmes.py",
          155
        ],
        [
          "test_real_repair_runner_and_curator_handoff",
          "tests/test_holmes.py",
          155
        ],
        [
          "test_ring3_branch_repair_and_ring4_step_level_dpo_end_to_end",
          "tests/test_attribution_repair_mutators.py",
          190
        ]
      ]
    },
    "trainer.noop": {
      "path": "src/atoll/rings/trainers.py",
      "line": [
        12,
        12,
        12
      ],
      "cls": "NoOpTrainer",
      "info": [
        [
          "空跑检查",
          "只推进检查点记录，权重保持原样。",
          "父检查点、样本清单和训练配方。",
          [
            "接收训练输入。",
            "复用原模型的权重引用。",
            "登记新代次与父子关系。"
          ],
          "新的检查点记录，模型权重没有更新。",
          "这是 RingsConfig 的默认训练器。要真正微调，需配置可用的训练后端、脚本和模型路径。"
        ],
        [
          "Dry run",
          "Advance checkpoint lineage without updating weights.",
          "Parent checkpoint, data and recipe.",
          [
            "Accept the training inputs.",
            "Reuse the original weight reference.",
            "Record the next generation."
          ],
          "A new checkpoint record pointing to unchanged weights.",
          "This is the default trainer. Select a training backend to update model weights."
        ]
      ],
      "args": [],
      "yaml": "rings:\n  trainer:\n    plugin: noop",
      "tests": [
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ],
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ],
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ]
      ]
    },
    "trainer.command": {
      "path": "src/atoll/rings/trainers.py",
      "line": [
        45,
        45,
        45
      ],
      "cls": "CommandTrainer",
      "info": [
        [
          "外部训练",
          "把训练数据和配方传给自定义脚本。",
          "数据文件、父模型、配方与外部命令。",
          [
            "展开命令模板中的路径和参数。",
            "执行已配置的训练程序。",
            "读取脚本返回的检查点信息。"
          ],
          "候选模型的检查点和脚本报告的指标。",
          "适合接入已有训练系统。若使用自定义损失，须声明 supports_objective，加载传入的目标函数文件，并报告对应的 objective_sha256。"
        ],
        [
          "External trainer",
          "Pass data and a recipe to an external command.",
          "Files, parent model and command template.",
          [
            "Fill the template with paths and parameters.",
            "Run the external process.",
            "Read its checkpoint metadata."
          ],
          "Candidate checkpoint and reported metrics.",
          "For a custom objective, declare support and report the actual objective_sha256."
        ]
      ],
      "args": [
        [
          "command",
          "required"
        ],
        [
          "check",
          "true"
        ],
        [
          "supports_objective",
          "false"
        ]
      ],
      "yaml": "rings:\n  trainer:\n    plugin: command\n    params:\n      check: true\n      supports_objective: false\n      command: python train.py --data {dataset_json} --out {out_dir}",
      "tests": [
        [
          "test_ring5_command_trainer_bridge",
          "tests/test_rings_and_guards.py",
          174
        ],
        [
          "test_ring5_command_trainer_bridge",
          "tests/test_rings_and_guards.py",
          174
        ],
        [
          "test_ring5_command_trainer_bridge",
          "tests/test_rings_and_guards.py",
          174
        ]
      ]
    },
    "trainer.lora_script": {
      "path": "src/atoll/rings/lora_script_trainer.py",
      "line": [
        19,
        17,
        17
      ],
      "cls": "LoraScriptTrainer",
      "info": [
        [
          "脚本微调",
          "用已有脚本训练 LoRA，读取合并后的权重。",
          "SFT 示范、DPO 偏好对、父模型和训练配方。",
          [
            "将单轮样本写成脚本使用的 JSONL。",
            "按配方运行外部微调脚本。",
            "核对输出目录，读取指标并记录耗时。"
          ],
          "候选模型的检查点与 GPU 用量。",
          "单卡示例的外部脚本需另行提供。命令含 {objective_path} 才支持自定义损失。脚本须报告实际启用、无回退且完成 DPO 步骤，桥接器才记录损失哈希。"
        ],
        [
          "LoRA script",
          "Train adapters with a script and load the merged checkpoint.",
          "Examples, preference pairs, model and recipe.",
          [
            "Write the training files.",
            "Run the configured fine-tuning script.",
            "Check the output folder and read metrics."
          ],
          "A checkpoint and GPU-hour accounting.",
          "The command must accept {objective_path} to support a custom loss. It must report active use without fallback and at least one DPO step."
        ]
      ],
      "args": [
        [
          "command",
          "required"
        ],
        [
          "gpus",
          "1"
        ],
        [
          "prefix",
          "atoll"
        ],
        [
          "multi_turn",
          "false"
        ]
      ],
      "yaml": "rings:\n  trainer:\n    plugin: lora_script\n    params:\n      gpus: 1\n      prefix: atoll\n      multi_turn: false\n      command: python train.py --model {base_model} --data {data_dir} --out {out_prefix} --metrics\n        {metrics_out}",
      "tests": [
        [
          "test_objective_counts_only_when_the_script_really_used_it",
          "tests/test_local_gpu.py",
          232
        ],
        [
          "test_objective_counts_only_when_the_script_really_used_it",
          "tests/test_local_gpu.py",
          223
        ],
        [
          "test_objective_counts_only_when_the_script_really_used_it",
          "tests/test_local_gpu.py",
          223
        ]
      ]
    },
    "trainer.zenith_lora": {
      "path": "src/atoll/rings/zenith_trainer.py",
      "line": [
        98,
        99,
        99
      ],
      "cls": "ZenithLoRATrainer",
      "info": [
        [
          "集群微调",
          "把 LoRA 训练和权重合并交给 Zenith 任务。",
          "非空 SFT 数据、可用偏好对、父检查点和配方。",
          [
            "转换数据并准备分布式训练任务。",
            "执行监督微调，按配置执行偏好训练。",
            "等待任务结束并定位合并权重。"
          ],
          "候选检查点与任务记录。",
          "适用于已有 Zenith 环境的训练。选中插件后仍需对应的运行环境、模型路径与作业配置。"
        ],
        [
          "Zenith training",
          "Dispatch LoRA training and merge jobs to Zenith.",
          "Nonempty SFT data, optional preferences, model and recipe.",
          [
            "Prepare the distributed job.",
            "Run supervised and optional preference training.",
            "Wait for completion and locate merged weights."
          ],
          "A candidate checkpoint and job records.",
          "Requires an existing Zenith installation with its own model paths and scheduling configuration."
        ]
      ],
      "args": [
        [
          "lora_r",
          "32"
        ],
        [
          "lora_alpha",
          "64"
        ],
        [
          "poll_interval_sec",
          "45"
        ]
      ],
      "yaml": "rings:\n  trainer:\n    plugin: zenith_lora\n    params:\n      lora_r: 32\n      lora_alpha: 64\n      poll_interval_sec: 45",
      "tests": [
        [
          "test_registry_lists_and_describes_level3_plugins_with_locked_gate",
          "tests/test_level3_dynamic_plugins.py",
          27
        ],
        [
          "test_registry_lists_and_describes_level3_plugins_with_locked_gate",
          "tests/test_level3_dynamic_plugins.py",
          27
        ],
        [
          "test_registry_lists_and_describes_level3_plugins_with_locked_gate",
          "tests/test_level3_dynamic_plugins.py",
          27
        ]
      ]
    },
    "gate.holdout": {
      "path": "src/atoll/rings/gates.py",
      "line": [
        130,
        130,
        130
      ],
      "cls": "HoldoutGate",
      "info": [
        [
          "留出验收",
          "比较候选模型与参照模型，检查是否可以晋升。",
          "固定留出题上两份模型的评测结果。",
          [
            "隔离无效运行，比较整体通过率。",
            "检查各题型退步、思考异常与长度膨胀。",
            "综合阈值，决定晋升、回滚或暂缓。"
          ],
          "验收报告、薄弱题型和决策依据。",
          "默认最低增益是 0.5 个百分点。另有无效运行率与退步等限制。留出集反复参与选模。可选的 final 集需预先单独留出。"
        ],
        [
          "Held-out checks",
          "Compare the candidate and reference on a fixed held-out set.",
          "Both models’ evaluations on the same held-out tasks.",
          [
            "Check invalid attempts and overall change.",
            "Check slice regressions, reasoning and token use.",
            "Decide whether to admit, roll back or hold."
          ],
          "A report with decision criteria and weak slices.",
          "The default gain threshold is 0.5 percentage points. Reserve a separate final split for independent evaluation."
        ]
      ],
      "args": [
        [
          "min_gain_pp",
          "0.5"
        ],
        [
          "max_invalid_rate",
          "0.05"
        ],
        [
          "max_slice_regression_pp",
          "5.0"
        ],
        [
          "max_token_inflation_ratio",
          "1.35"
        ]
      ],
      "yaml": "rings:\n  gate:\n    plugin: holdout\n    params:\n      min_gain_pp: 0.5\n      max_invalid_rate: 0.05\n      max_slice_regression_pp: 5.0\n      max_token_inflation_ratio: 1.35",
      "tests": [
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ],
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ],
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ]
      ]
    },
    "gate.three_lock": {
      "path": "src/atoll/rings/gates.py",
      "line": [
        325,
        325,
        325
      ],
      "cls": "ThreeLockGate",
      "info": [
        [
          "多项验收",
          "在留出验收之外，增加对新题和跨域表现的检查。",
          "留出评测及已启用的新题、域外和锚点结果。",
          [
            "先运行基础留出检查。",
            "核对可用的临时新题与域外结果。",
            "检查对照能力是否退步，合并决策。"
          ],
          "带分项检查结果的准入报告。",
          "启用哪些数据分支取决于运行配置和可用任务。选择该插件不会自动补齐缺失的域外数据。"
        ],
        [
          "Transfer checks",
          "Extend held-out checks to fresh tasks and transfer.",
          "Held-out results plus available one-shot, OOD and anchor data.",
          [
            "Apply the base checks.",
            "Examine available fresh and out-of-domain results.",
            "Check anchor regression and combine decisions."
          ],
          "A decision with per-check results.",
          "Available checks depend on the configured evaluation data and enabled branches."
        ]
      ],
      "args": [
        [
          "min_gain_pp",
          "0.5"
        ],
        [
          "max_oneshot_gap_pp",
          "10.0"
        ],
        [
          "max_anchor_regression_pp",
          "1.5"
        ]
      ],
      "yaml": "rings:\n  gate:\n    plugin: three_lock\n    params:\n      min_gain_pp: 0.5\n      max_oneshot_gap_pp: 10.0\n      max_anchor_regression_pp: 1.5",
      "tests": [
        [
          "test_ring6_three_lock_gate_blocks_thinking_collapse_and_gaming",
          "tests/test_rings_and_guards.py",
          122
        ],
        [
          "test_ring6_three_lock_gate_blocks_thinking_collapse_and_gaming",
          "tests/test_rings_and_guards.py",
          122
        ],
        [
          "test_ring6_three_lock_gate_blocks_thinking_collapse_and_gaming",
          "tests/test_rings_and_guards.py",
          122
        ]
      ]
    },
    "gate.paired_stat": {
      "path": "src/atoll/rings/gates.py",
      "line": [
        428,
        428,
        428
      ],
      "cls": "PairedStatGate",
      "info": [
        [
          "统计验收",
          "额外检查同题收益能否与测量噪声区分。",
          "同题得分、配对比较器及可用的噪声报告。",
          [
            "继承多项验收检查。",
            "对齐比较单位，检查样本量和统计结果。",
            "有噪声估计时再核对增益幅度。"
          ],
          "带统计证据和检查理由的准入报告。",
          "配置可决定样本不足时拒绝还是警告。比较器由 eval.comparator 指定，证据强度还取决于配对、样本量和基线是否重跑。"
        ],
        [
          "Paired statistics",
          "Check whether paired gains exceed measured noise.",
          "Aligned scores, comparator and optional noise reports.",
          [
            "Run transfer checks.",
            "Check sample size and paired statistics.",
            "Compare with measured noise when available."
          ],
          "An admission report with statistical evidence.",
          "The configuration can fail or warn on too few units. Select the comparator under eval.comparator."
        ]
      ],
      "args": [
        [
          "min_units",
          "8"
        ],
        [
          "underpowered",
          "fail"
        ],
        [
          "noise_multiplier",
          "1.0"
        ],
        [
          "require_noise",
          "false"
        ]
      ],
      "yaml": "rings:\n  gate:\n    plugin: paired_stat\n    params:\n      min_units: 8\n      underpowered: fail\n      noise_multiplier: 1.0\n      require_noise: false",
      "tests": [
        [
          "test_gate_admits_real_gain_and_rejects_pure_noise",
          "tests/test_stats_final_noise.py",
          352
        ],
        [
          "test_gate_admits_real_gain_and_rejects_pure_noise",
          "tests/test_stats_final_noise.py",
          352
        ],
        [
          "test_gate_admits_real_gain_and_rejects_pure_noise",
          "tests/test_stats_final_noise.py",
          352
        ]
      ]
    },
    "advisor.deficit_weighted": {
      "path": "src/atoll/rings/advisors.py",
      "line": [
        47,
        47,
        47
      ],
      "cls": "DeficitWeightedAdvisor",
      "info": [
        [
          "弱项加权",
          "按各类题的表现分配下一代训练量。",
          "各类题的通过率、样本量和配额上下限。",
          [
            "找到表现较弱的题型。",
            "给弱项分配更多额度，给强项保留份额。",
            "将各类份额调整到允许范围。"
          ],
          "供出题器使用的分组配额和下一代计划。",
          "框架的规则型默认策略。适合建立人工对照，不调用科研模型。"
        ],
        [
          "Deficit weighting",
          "Allocate more practice to weaker task slices.",
          "Slice performance, counts and quota limits.",
          [
            "Find weak slices.",
            "Allocate more practice while preserving other slices.",
            "Bound the resulting quotas."
          ],
          "A plan with per-slice quotas.",
          "The default policy uses deterministic rules without consulting a scientist model."
        ]
      ],
      "args": [
        [
          "min_quota",
          "0.1"
        ],
        [
          "max_quota",
          "0.5"
        ],
        [
          "oneshot_eval_count",
          "20"
        ]
      ],
      "yaml": "rings:\n  advisor:\n    plugin: deficit_weighted\n    params:\n      min_quota: 0.1\n      max_quota: 0.5\n      oneshot_eval_count: 20",
      "tests": [
        [
          "test_repeated_runs_are_ready_for_a_level_test",
          "tests/test_agent_line.py",
          298
        ],
        null,
        null
      ]
    },
    "advisor.causal_meta": {
      "path": "src/atoll/rings/advisors.py",
      "line": [
        141,
        141,
        141
      ],
      "cls": "CausalMetaAdvisor",
      "info": [
        [
          "规则诊断",
          "按预设规则把失败信号转成训练建议。",
          "行为标签、验收报告和历史表现。",
          [
            "识别薄弱分组和异常行为。",
            "按诊断规则调整采样或回放。",
            "生成受约束的训练建议。"
          ],
          "带诊断说明、配额和配方的计划。",
          "适合需要可复查规则的实验。这里的诊断是一组启发式判断，单靠它不能确认因果关系。"
        ],
        [
          "Rule diagnosis",
          "Turn failure evidence into sampling and training adjustments.",
          "Behavior tags, admission reports and history.",
          [
            "Identify weak slices and abnormal behavior.",
            "Adjust sampling or replay.",
            "Produce a bounded recipe."
          ],
          "A diagnosis, quotas and a training plan.",
          "Heuristic diagnostics suggest hypotheses. Establish causality with controlled comparisons."
        ]
      ],
      "args": [
        [
          "min_quota",
          "0.1"
        ],
        [
          "max_quota",
          "0.5"
        ],
        [
          "sparse_reward_threshold_pct",
          "40.0"
        ]
      ],
      "yaml": "rings:\n  advisor:\n    plugin: causal_meta\n    params:\n      min_quota: 0.1\n      max_quota: 0.5\n      sparse_reward_threshold_pct: 40.0",
      "tests": [
        [
          "test_ring7_causal_meta_advisor_routes_by_attribution_rates",
          "tests/test_attribution_repair_mutators.py",
          403
        ],
        [
          "test_ring7_causal_meta_advisor_routes_by_attribution_rates",
          "tests/test_attribution_repair_mutators.py",
          403
        ],
        [
          "test_ring7_causal_meta_advisor_routes_by_attribution_rates",
          "tests/test_attribution_repair_mutators.py",
          403
        ]
      ]
    },
    "advisor.random_recipe": {
      "path": "src/atoll/rings/advisors.py",
      "line": [
        108,
        108,
        108
      ],
      "cls": "RandomRecipeAdvisor",
      "info": [
        [
          "随机搜索",
          "随机试验已有训练参数，给 L2 建立对照。",
          "可选的参数范围、种子和验收报告。",
          [
            "保留规则生成的数据计划。",
            "在允许范围内随机抽取训练参数。",
            "记录本次抽取的配方。"
          ],
          "一份可与科研模型方案比较的训练配方。",
          "比较模型调参和随机搜索时，两组应使用相同的搜索预算、训练起点和评测协议。"
        ],
        [
          "Random search",
          "Sample training parameters for an L2 control.",
          "Search space, random seed and admission report.",
          [
            "Keep the rule-based data plan.",
            "Sample an allowed recipe.",
            "Save the chosen parameters."
          ],
          "A recipe for comparison with model proposals.",
          "Match the search budget, training start and evaluation protocol across arms."
        ]
      ],
      "args": [
        [
          "seed",
          "0"
        ]
      ],
      "yaml": "rings:\n  advisor:\n    plugin: random_recipe\n    params:\n      seed: 0",
      "tests": [
        [
          "test_random_recipe_is_a_reproducible_search_inside_the_bounds",
          "tests/test_rsi_levels.py",
          115
        ],
        [
          "test_random_recipe_is_a_reproducible_search_inside_the_bounds",
          "tests/test_rsi_levels.py",
          115
        ],
        [
          "test_random_recipe_is_a_reproducible_search_inside_the_bounds",
          "tests/test_rsi_levels.py",
          115
        ]
      ]
    },
    "advisor.reflective_meta": {
      "path": "src/atoll/rings/reflective_advisor.py",
      "line": [
        139,
        138,
        138
      ],
      "cls": "ReflectiveMetaAdvisor",
      "info": [
        [
          "历史反思",
          "让科研模型根据历代得失修订规则方案。",
          "本轮报告、历史摘要和跨代决策账本。",
          [
            "先生成保底的规则计划。",
            "让模型根据历史提出结构化修改。",
            "校验参数范围，异常时采用规则方案。"
          ],
          "修订后的计划或保底方案，以及决策记录。",
          "适合从过往经验提出下一轮假设。它侧重读取摘要并生成计划，多轮操作工具可查看 agentic_orchestrator。"
        ],
        [
          "Reflection",
          "Ask a scientist to revise a plan from previous results.",
          "Current report and the cross-generation ledger.",
          [
            "Prepare a fallback plan.",
            "Ask for structured changes.",
            "Validate bounds and fall back on errors."
          ],
          "A revised or fallback plan with decision records.",
          "Use agentic_orchestrator for multiple rounds of tool use."
        ]
      ],
      "args": [
        [
          "model",
          "Qwen4-35B-A3B"
        ],
        [
          "focus_axis",
          "null"
        ],
        [
          "min_quota",
          "0.05"
        ],
        [
          "max_quota",
          "0.35"
        ]
      ],
      "yaml": "rings:\n  advisor:\n    plugin: reflective_meta\n    params:\n      model: Qwen4-35B-A3B\n      min_quota: 0.05\n      max_quota: 0.35",
      "tests": [
        [
          "test_reflective_advisor_supports_fresh_base_cumulative_and_lora_r64",
          "tests/test_level3_dynamic_plugins.py",
          47
        ],
        [
          "test_reflective_advisor_supports_fresh_base_cumulative_and_lora_r64",
          "tests/test_level3_dynamic_plugins.py",
          47
        ],
        [
          "test_reflective_advisor_supports_fresh_base_cumulative_and_lora_r64",
          "tests/test_level3_dynamic_plugins.py",
          47
        ]
      ]
    },
    "advisor.agentic_orchestrator": {
      "path": "src/atoll/rings/agentic_orchestrator.py",
      "line": [
        381,
        380,
        380
      ],
      "cls": "AgenticPluginOrchestrator",
      "info": [
        [
          "工具编排",
          "科研模型用工具检查失败，再提交下一代方案。",
          "上轮验收报告、训练轨迹和可用插件。",
          [
            "查看低分题型，抽查失败样本。",
            "选择插件，也可按权限编写和试验插件。",
            "提交计划，引擎按自主等级限制改动。"
          ],
          "下一代使用的插件、采样配额和训练配方。",
          "适合让科研模型多轮调用工具。单卡示例设为 L1，科研模型只能改数据侧的方案。模型未有效提交时要单列规则回退。"
        ],
        [
          "Tool orchestration",
          "Inspect failures and submit a plan for the next generation.",
          "Evaluation history, training evidence and the plugin catalog.",
          [
            "Inspect weak slices and failed attempts.",
            "Select or author plugins within the allowed scope.",
            "Submit the plan for autonomy checks."
          ],
          "Plugins, data quotas and a training recipe.",
          "The single-GPU L1 example fixes training while the scientist changes data decisions. Track rule fallback separately."
        ]
      ],
      "args": [
        [
          "model",
          "Qwen4-35B-A3B-Gen2"
        ],
        [
          "max_turns",
          "10"
        ],
        [
          "enable_level4_research",
          "false"
        ]
      ],
      "yaml": "rings:\n  advisor:\n    plugin: agentic_orchestrator\n    params:\n      model: Qwen4-35B-A3B-Gen2\n      max_turns: 10\n      enable_level4_research: false",
      "tests": [
        [
          "test_agentic_orchestrator_multi_turn_tools_and_gate_lock",
          "tests/test_level3_dynamic_plugins.py",
          96
        ],
        [
          "test_agentic_orchestrator_multi_turn_tools_and_gate_lock",
          "tests/test_level3_dynamic_plugins.py",
          96
        ],
        [
          "test_agentic_orchestrator_multi_turn_tools_and_gate_lock",
          "tests/test_level3_dynamic_plugins.py",
          96
        ]
      ]
    },
    "advisor.level4_scientist": {
      "path": "src/atoll/rings/agentic_orchestrator.py",
      "line": [
        1217,
        1216,
        1216
      ],
      "cls": "Level4ResearchOrchestrator",
      "info": [
        [
          "科研助手",
          "给工具编排器增加检索、实验笔记和导师咨询。",
          "验收报告、实验历史、工具和咨询额度。",
          [
            "检查失败类型与以往尝试。",
            "按需检索论文、寻找基准或咨询导师。",
            "验证插件并提交计划，留下调用记录。"
          ],
          "带决策来源的改进计划和科研记录。",
          "适合研究如何改进训练流程。该插件名沿用早期命名。使用它能开放科研工具，是否达到 L4 还要考察改进者本身的进步。"
        ],
        [
          "Research tools",
          "Add search, a lab notebook and budgeted mentor calls.",
          "Reports, history and research budgets.",
          [
            "Review failures and earlier attempts.",
            "Search for papers or consult a mentor if needed.",
            "Check the plugin and record the plan."
          ],
          "A plan with provenance and research activity.",
          "The name is historical. Enabling research tools does not establish that the scientist passed L4."
        ]
      ],
      "args": [
        [
          "max_turns",
          "12"
        ],
        [
          "max_mentor_calls_per_gen",
          "2"
        ],
        [
          "max_web_searches_per_gen",
          "4"
        ],
        [
          "max_benchmark_discoveries_per_gen",
          "3"
        ]
      ],
      "yaml": "rings:\n  advisor:\n    plugin: level4_scientist\n    params:\n      max_turns: 12\n      max_mentor_calls_per_gen: 0\n      max_web_searches_per_gen: 4\n      max_benchmark_discoveries_per_gen: 3",
      "tests": [
        [
          "test_level4_orchestrator_12_tools_and_lab_notebook",
          "tests/test_level4_research_and_notebook.py",
          127
        ],
        [
          "test_level4_orchestrator_12_tools_and_lab_notebook",
          "tests/test_level4_research_and_notebook.py",
          127
        ],
        [
          "test_level4_orchestrator_12_tools_and_lab_notebook",
          "tests/test_level4_research_and_notebook.py",
          127
        ]
      ]
    },
    "comparator.paired_bootstrap": {
      "path": "src/atoll/comparators.py",
      "line": [
        62,
        62,
        62
      ],
      "cls": "PairedBootstrapComparator",
      "info": [
        [
          "配对重采样",
          "估计同一批题上两模型的平均分差与不确定性。",
          "按题目或组对齐的候选与参照得分。",
          [
            "求各配对单位的分差。",
            "重复有放回地抽取配对单位。",
            "汇总平均分差分布。"
          ],
          "估计增益、置信区间及单侧 p 值。",
          "属于 eval.comparator 的默认选择。常规 holdout 不会因此自动要求统计显著，paired_stat 可将比较结果纳入准入。"
        ],
        [
          "Paired bootstrap",
          "Estimate uncertainty in the mean paired score difference.",
          "Aligned task or group scores.",
          [
            "Compute per-unit differences.",
            "Resample paired units with replacement.",
            "Summarize the mean difference distribution."
          ],
          "Estimated gain, interval and one-sided p-value.",
          "This is the default comparator. Statistical admission requires an appropriate gate."
        ]
      ],
      "args": [
        [
          "alpha",
          "0.05"
        ],
        [
          "n_resamples",
          "4000"
        ],
        [
          "seed",
          "20260101"
        ]
      ],
      "yaml": "eval:\n  comparator:\n    plugin: paired_bootstrap\n    params:\n      alpha: 0.05\n      n_resamples: 4000\n      seed: 20260101",
      "tests": [
        [
          "test_bootstrap_is_reproducible_and_drops_unpaired_units",
          "tests/test_stats_final_noise.py",
          93
        ],
        [
          "test_bootstrap_is_reproducible_and_drops_unpaired_units",
          "tests/test_stats_final_noise.py",
          93
        ],
        [
          "test_bootstrap_is_reproducible_and_drops_unpaired_units",
          "tests/test_stats_final_noise.py",
          93
        ]
      ]
    },
    "comparator.sign_test": {
      "path": "src/atoll/comparators.py",
      "line": [
        112,
        112,
        112
      ],
      "cls": "SignTestComparator",
      "info": [
        [
          "符号检验",
          "比较同题改对和改错的数量。",
          "对齐后的配对得分。",
          [
            "跳过两边相同的结果。",
            "统计变好和变差的单位数。",
            "做单侧精确符号检验。"
          ],
          "胜负计数和单侧显著性结果。",
          "侧重变化方向，忽略平局，也不根据变化幅度加权。"
        ],
        [
          "Sign test",
          "Compare improvements and regressions on matched units.",
          "Paired scores.",
          [
            "Ignore ties.",
            "Count wins and losses.",
            "Run a one-sided exact sign test."
          ],
          "Win and loss counts and a significance result.",
          "This comparator uses direction and ignores the size of a score difference."
        ]
      ],
      "args": [
        [
          "alpha",
          "0.05"
        ]
      ],
      "yaml": "eval:\n  comparator:\n    plugin: sign_test\n    params:\n      alpha: 0.05",
      "tests": [
        [
          "test_sign_test_exact_p_value",
          "tests/test_stats_final_noise.py",
          102
        ],
        [
          "test_sign_test_exact_p_value",
          "tests/test_stats_final_noise.py",
          102
        ],
        [
          "test_sign_test_exact_p_value",
          "tests/test_stats_final_noise.py",
          102
        ]
      ]
    },
    "engine.default": {
      "path": "src/atoll/engine.py",
      "line": [
        95,
        93,
        93
      ],
      "cls": "AtollEngine",
      "info": [
        [
          "默认引擎",
          "按代调度七个环节，保存中间产物并隔离评测。",
          "配置、插件注册表和历史运行档案。",
          [
            "初始化训练插件和独立的评测实例。",
            "第 0 代登记基座，可用训练题做诊断。",
            "正常代执行出题、采样、判分、筛选、训练、准入和决策。"
          ],
          "每代数据、检查点、准入报告和下一代计划。",
          "run_loop 默认在训练代验收失败后停止。practice 另行从同一起点分出科研方案与人工对照，每个分支评测后结束，结果供后续经验整理。"
        ],
        [
          "Default engine",
          "Schedule the seven rings and isolate evaluation instances.",
          "Configuration, plugin registry and generation history.",
          [
            "Initialize training and evaluation plugins.",
            "Record the base model at generation zero.",
            "Execute the training cycle and prepare the next plan."
          ],
          "Datasets, checkpoints, gate reports and plans.",
          "The default loop stops on a failed training gate. Practice branches share a starting point and end after evaluation."
        ]
      ],
      "args": [],
      "yaml": "engine:\n  plugin: default",
      "tests": [
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ],
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ],
        [
          "test_e2e_single_cell_harbor_three_generations",
          "tests/test_e2e_loop.py",
          47
        ]
      ]
    }
  },
  "params": {
    "contrast_group_key": [
      "配对分组使用的元数据键",
      "Metadata key for paired tasks"
    ],
    "contrast_role_key": [
      "区分对照和目标的角色键",
      "Metadata key for base and target roles"
    ],
    "id_key": [
      "唯一题号字段",
      "Unique task identifier"
    ],
    "prompt_key": [
      "用户问题字段",
      "Question text field"
    ],
    "category_key": [
      "题目分类字段",
      "Task category field"
    ],
    "base_seed": [
      "控制任务抽样或合成的随机种子",
      "Seed for sampling or generation"
    ],
    "mutate_files": [
      "允许替换内容的文件列表",
      "List of files to transform"
    ],
    "replacements": [
      "模板的替换规则",
      "Template replacement rules"
    ],
    "model": [
      "生成任务或提出方案的模型",
      "Model for generation or planning"
    ],
    "verify_in_docker": [
      "在容器中核验空解与参考解",
      "Run both environment checks in Docker"
    ],
    "max_workers": [
      "最大并行工作数",
      "Maximum number of workers"
    ],
    "temperature": [
      "生成温度",
      "Sampling temperature"
    ],
    "synth_count": [
      "计划合成的候选题数量",
      "Target number of generated tasks"
    ],
    "max_ngram_jaccard": [
      "与对照题库比较时允许的 n-gram 相似度上限",
      "Maximum n-gram Jaccard similarity to reference tasks"
    ],
    "zpd_low": [
      "优先区间的通过率下限",
      "Lower edge of the target pass-rate band"
    ],
    "zpd_high": [
      "优先区间的通过率上限",
      "Upper edge of the target pass-rate band"
    ],
    "task_pass_rates": [
      "按题号提供的历史通过率",
      "Historical pass rates keyed by task"
    ],
    "max_decomposed_per_parent": [
      "每个母题最多生成的练习数",
      "Maximum exercises per source task"
    ],
    "verify_timeout_sec": [
      "验证子进程超时秒数",
      "Timeout for verification in seconds"
    ],
    "fallback_keep_if_empty": [
      "全被筛除时是否从原候选回填",
      "Reuse original candidates if all were filtered"
    ],
    "pass_threshold": [
      "达到通过判定的得分阈值",
      "Score required for a pass"
    ],
    "expect_reasoning": [
      "是否预期轨迹包含推理内容",
      "Expect reasoning in the trajectory"
    ],
    "min_reasoning_chars": [
      "识别有效推理的最少字符数",
      "Minimum reasoning length in characters"
    ],
    "early_window": [
      "识别早期探索的步骤范围",
      "Steps considered early exploration"
    ],
    "strict_outcome_only": [
      "仅使用最终结果计分",
      "Use outcome-only scoring"
    ],
    "min_prefix_steps_for_branch": [
      "允许前缀分支所需的最少步骤",
      "Minimum prefix steps to allow branching"
    ],
    "mirrors": [
      "按任务提供的开局观测记录",
      "Opening measurement receipts keyed by task"
    ],
    "catalogs": [
      "按任务提供的观测目录记录",
      "Observation catalog receipts keyed by task"
    ],
    "agent": [
      "Harbor 执行智能体",
      "Agent used by Harbor"
    ],
    "environment_type": [
      "任务执行环境的后端",
      "Task environment backend"
    ],
    "base_pass_prob": [
      "初始模拟通过概率",
      "Simulated initial pass probability"
    ],
    "gen_gain_per_step": [
      "每代增加的模拟通过概率",
      "Simulated gain per generation"
    ],
    "seed": [
      "控制随机性的种子",
      "Random seed"
    ],
    "verifier": [
      "核验回答的 Python 函数路径",
      "Import path for the answer verifier"
    ],
    "max_tokens": [
      "默认输出长度上限",
      "Default output token limit"
    ],
    "train_max_tokens": [
      "训练采样循环使用的输出预算",
      "Rotating token budgets for training"
    ],
    "concurrency": [
      "最大并发请求数",
      "Maximum concurrent requests"
    ],
    "base_runner": [
      "被包装的基础运行器，直接配置时需指定",
      "Base runner to wrap, required in a direct configuration"
    ],
    "max_repair_attempts": [
      "每题最多重试次数",
      "Maximum repair attempts per task"
    ],
    "branch_k": [
      "每个可续写分支的采样次数",
      "Number of continuations per branch"
    ],
    "max_repair_tasks": [
      "本批最多修复的任务数",
      "Maximum tasks to repair per batch"
    ],
    "repair_temperature": [
      "修复时的采样温度",
      "Sampling temperature for repairs"
    ],
    "cross_gen_replay_ratio": [
      "跨代正例回放比例，可被本轮计划覆盖",
      "Cross-generation replay ratio, subject to the plan"
    ],
    "max_per_task": [
      "每题保留的正例上限",
      "Maximum positives kept per task"
    ],
    "require_matched_reasoning": [
      "检查正负样本的推理内容",
      "Check reasoning on both sides of a pair"
    ],
    "min_chosen_to_rejected_rchars_per_turn_ratio": [
      "声明的推理长度比下限，当前配对路径未使用",
      "Declared length ratio bound, unused on the current pairing path"
    ],
    "include_truncation_negatives": [
      "允许截断回答作为负例",
      "Allow truncated responses as negative examples"
    ],
    "min_step_dpo_prefix_len": [
      "步骤级配对的最短共享前缀",
      "Minimum shared prefix for step-level pairs"
    ],
    "command": [
      "外部脚本命令模板，须替换为可用脚本",
      "Command template for your external training script"
    ],
    "check": [
      "命令非零退出时抛出异常",
      "Raise an error on a nonzero exit"
    ],
    "supports_objective": [
      "声明训练脚本可加载损失插件",
      "Declare support for an objective plugin"
    ],
    "gpus": [
      "用于计算 GPU 小时的卡数",
      "Device count used to compute GPU hours"
    ],
    "prefix": [
      "输出名称前缀",
      "Output name prefix"
    ],
    "lora_r": [
      "低秩适配器的秩",
      "Rank of the low-rank adapter"
    ],
    "lora_alpha": [
      "适配器的缩放参数",
      "Adapter scaling parameter"
    ],
    "poll_interval_sec": [
      "查询作业状态的间隔秒数",
      "Job polling interval in seconds"
    ],
    "min_gain_pp": [
      "最低增益，单位为百分点",
      "Minimum gain in percentage points"
    ],
    "max_invalid_rate": [
      "允许的最大无效评测比例",
      "Maximum invalid fraction"
    ],
    "max_slice_regression_pp": [
      "允许分组通过率下降的最大百分点",
      "Maximum slice regression in percentage points"
    ],
    "max_token_inflation_ratio": [
      "候选与基线平均 token 数之比的上限",
      "Maximum token use relative to baseline"
    ],
    "max_oneshot_gap_pp": [
      "新题与留出表现的差距上限，单位为百分点",
      "Maximum one-shot gap in percentage points"
    ],
    "max_anchor_regression_pp": [
      "对照角色允许退步的最大百分点",
      "Maximum anchor regression in percentage points"
    ],
    "min_units": [
      "配对统计最低样本数",
      "Minimum number of paired units"
    ],
    "underpowered": [
      "样本不足时拒绝或警告",
      "Fail or warn when underpowered"
    ],
    "noise_multiplier": [
      "噪声阈值倍数",
      "Multiplier on measured noise"
    ],
    "require_noise": [
      "是否必须提供噪声测量",
      "Require an explicit noise report"
    ],
    "min_quota": [
      "单类任务配额下限",
      "Minimum quota per slice"
    ],
    "max_quota": [
      "单类任务配额上限",
      "Maximum quota per slice"
    ],
    "oneshot_eval_count": [
      "计划建议的新题评测数量",
      "Suggested one-shot evaluation size"
    ],
    "sparse_reward_threshold_pct": [
      "判断奖励稀疏的百分比阈值",
      "Percentage threshold for sparse rewards"
    ],
    "focus_axis": [
      "划分薄弱项的维度",
      "Axis used to identify weak slices"
    ],
    "max_turns": [
      "每代工具交互轮数上限",
      "Maximum tool turns per generation"
    ],
    "enable_level4_research": [
      "启用论文检索与外部咨询等工具",
      "Enable optional research tools"
    ],
    "max_mentor_calls_per_gen": [
      "每代最多咨询导师的次数",
      "Mentor calls allowed per generation"
    ],
    "max_web_searches_per_gen": [
      "每代的检索次数上限",
      "Searches allowed per generation"
    ],
    "max_benchmark_discoveries_per_gen": [
      "每代基准发现次数上限",
      "Benchmark discoveries per generation"
    ],
    "alpha": [
      "显著性水平",
      "Significance level"
    ],
    "n_resamples": [
      "配对重采样次数",
      "Number of bootstrap draws"
    ],
    "multi_turn": [
      "保留多轮对话和工具调用，需脚本支持",
      "Keep multiple turns and tool calls for a compatible script"
    ],
    "max_error_share": [
      "环境错误占比超过该值则停止",
      "Stop when environment errors exceed this fraction"
    ]
  },
  "recipes": [
    [
      "examples/holmes_attribution.yaml",
      "experiment: holmes_example\nbenchmark:\n  source: ./tasks\nmodel:\n  base: mock\nrings:\n  2_judge: holmes_attribution\n  3_runner:\n    plugin: branch_repair_reroll\n    params:\n      base_runner: mock\n      max_repair_attempts: 1\n      branch_k: 1\n  4_curator: repair_dehint_step\n  5_trainer: noop\n  7_advisor: deficit_weighted\neval:\n  judge: harbor_test\n  runner: mock"
    ],
    [
      "examples/harbor_generic.yaml",
      "experiment: harbor_generic_l0\nruns_dir: .atoll/runs\n\nbenchmark:\n  adapter: harbor\n  source: /path/to/harbor/datasets/tracetrial-bench\n  heldout_ratio: 0.30\n  seed: 42\n\nmodel:\n  base: Qwen/Qwen4-35B-A3B\n  serve_endpoint: http://127.0.0.1:8000/v1\n\nrings:\n  1_mutator:\n    plugin: split_freeze\n  2_judge:\n    plugin: harbor_test\n    params:\n      expect_reasoning: true\n  3_runner:\n    plugin: harbor\n    params:\n      agent: terminus-2\n  4_curator:\n    plugin: selfplay_dehint\n    params:\n      require_matched_reasoning: true\n      cross_gen_replay_ratio: 0.25\n  5_trainer:\n    plugin: command\n    params:\n      command: \"python3 train_lora.py --sft {sft_path} --dpo {dpo_path} --recipe {recipe_json} --out {out_dir}\"\n  6_gate:\n    plugin: holdout\n    params:\n      min_gain_pp: 1.0\n      max_thinking_collapse_pct: 5.0\n  7_advisor:\n    plugin: deficit_weighted\n\nloop:\n  generations: 3\n  stop_on_gate_fail: true\n  run_oneshot: false"
    ],
    [
      "examples/single_gpu/supergpqa_practice.yaml",
      "experiment: supergpqa_practice\nruns_dir: runs\n\nbenchmark:\n  adapter: qa\n  source: modelcard_benchmarks:load_supergpqa\n  name: supergpqa\n\nmodel:\n  base: /path/to/Qwen3.5-9B\nscientist:\n  model: /path/to/Qwen3.5-9B\n  checkpoint_id: qwen9b_base\nautonomy:\n  max_level: L1\n  fixed_recipe:\n    learning_rate: 1.0e-4\n    epochs: 2.0\n    dpo_learning_rate: 1.5e-5\n    dpo_epochs: 2.0\n    lora_r: 64\n    lora_alpha: 128\n\nserving:\n  command: >-\n    vllm serve {model} --served-model-name {name} --host 127.0.0.1 --port {port}\n    --tensor-parallel-size 1 --trust-remote-code --language-model-only --max-model-len 32768\n    --gpu-memory-utilization 0.90 --max-num-seqs 32\n    --reasoning-parser qwen3 --enable-auto-tool-choice --tool-call-parser qwen3_coder\n\nrings:\n  runner:\n    plugin: chat\n    params:\n      verifier: modelcard_benchmarks:verify_supergpqa\n      max_tokens: 8192\n      train_max_tokens: [8192, 4096]\n      concurrency: 28\n  curator: shortest_correct\n  trainer:\n    plugin: lora_script\n    params:\n      command: >-\n        HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True\n        PATH=$ANYRSI/env/train_overlay/bin:$PATH\n        PYTHONPATH=$ANYRSI/env/train_overlay:$ANYRSI/code/atoll/src:$ANYRSI/code/multibench\n        python3 $ANYRSI/code/level5/qwen35_9b_l5_train.py\n        --base-model {base_model} --data-dir {data_dir} --out-prefix {out_prefix}\n        --checkpoints-root $ANYRSI/checkpoints --metrics-out {metrics_out}\n        --objective-plugin {objective_path} --lora-r {lora_r}\n        --sft-lr {learning_rate} --sft-epochs {epochs}\n        --dpo-lr {dpo_learning_rate} --dpo-epochs {dpo_epochs}\n        --rpo-alpha {rpo_alpha} --dpo-beta {dpo_beta} --max-seq-len 8192 --seed {seed}\n  advisor:\n    plugin: agentic_orchestrator\n    params:\n      max_turns: 14\n      extra_body: {max_tokens: 12288}\n\nloop:\n  run_oneshot: false\n  diagnose_tasks: 60\n  train_budget_per_gen: 220\n  run_seed: 1\n\neval:\n  samples: 2"
    ],
    [
      "examples/agent/tmax_practice.yaml",
      "experiment: tmax_1\nruns_dir: runs\n\nbenchmark:\n  source: data/tmax/block_1/tasks\n  heldout_freeze_file: data/tmax/block_1/heldout.txt\n  final_freeze_file: data/tmax/block_1/final.txt\n  name: tmax_1\n\nmodel:\n  base: /path/to/Qwen3.5-9B\nscientist:\n  model: /path/to/Qwen3.5-9B\n  checkpoint_id: qwen9b_base\nautonomy:\n  max_level: L1\n  fixed_recipe:\n    learning_rate: 1.0e-4\n    epochs: 2.0\n    dpo_learning_rate: 1.5e-5\n    dpo_epochs: 2.0\n    lora_r: 64\n    lora_alpha: 128\n\nserving:\n  command: >-\n    vllm serve {model} --served-model-name {name} --host 127.0.0.1 --port {port}\n    --tensor-parallel-size 1 --trust-remote-code --language-model-only --max-model-len 65536\n    --gpu-memory-utilization 0.90 --max-num-seqs 64 --enable-prefix-caching\n    --reasoning-parser qwen3 --enable-auto-tool-choice --tool-call-parser qwen3_coder\n\nrings:\n  runner:\n    plugin: harbor\n    params:\n      agent: terminus-2\n      environment_type: docker\n      concurrency: 64\n      max_error_share: 0.05\n      agent_kwargs:\n        max_turns: 64\n        store_all_messages: true\n        model_info: {max_input_tokens: 57344, max_output_tokens: 8192, input_cost_per_token: 0, output_cost_per_token: 0}\n  curator: cot_balanced_replay\n  trainer:\n    plugin: lora_script\n    params:\n      multi_turn: true\n      command: >-\n        HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True\n        PATH=$ANYRSI/env/train_overlay/bin:$PATH\n        PYTHONPATH=$ANYRSI/env/train_overlay:$ANYRSI/code/atoll/src\n        python3 -m atoll.training.lora_chat --replace\n        --base-model {base_model} --data-dir {data_dir} --out-prefix {out_prefix}\n        --checkpoints-root $ANYRSI/checkpoints --metrics-out {metrics_out}\n        --objective-plugin {objective_path} --lora-r {lora_r}\n        --sft-lr {learning_rate} --sft-epochs {epochs}\n        --dpo-lr {dpo_learning_rate} --dpo-epochs {dpo_epochs}\n        --rpo-alpha {rpo_alpha} --dpo-beta {dpo_beta} --max-seq-len 32768 --seed {seed}\n  advisor:\n    plugin: agentic_orchestrator\n    params:\n      max_turns: 14\n      extra_body: {max_tokens: 12288}\n\nloop:\n  run_oneshot: false\n  diagnose_tasks: 40\n  train_budget_per_gen: 220\n  run_seed: 1\n\neval:\n  samples: 2"
    ],
    [
      "examples/single_gpu/supergpqa_practice.yaml",
      "experiment: supergpqa_practice\nruns_dir: runs\n\nbenchmark:\n  adapter: qa\n  source: modelcard_benchmarks:load_supergpqa\n  name: supergpqa\n\nmodel:\n  base: /path/to/Qwen3.5-9B\nscientist:\n  model: /path/to/Qwen3.5-9B\n  checkpoint_id: qwen9b_base\nautonomy:\n  max_level: L1\n  fixed_recipe:\n    learning_rate: 1.0e-4\n    epochs: 2.0\n    dpo_learning_rate: 1.5e-5\n    dpo_epochs: 2.0\n    lora_r: 64\n    lora_alpha: 128\n\nserving:\n  command: >-\n    vllm serve {model} --served-model-name {name} --host 127.0.0.1 --port {port}\n    --tensor-parallel-size 1 --trust-remote-code --language-model-only --max-model-len 32768\n    --gpu-memory-utilization 0.90 --max-num-seqs 32\n    --reasoning-parser qwen3 --enable-auto-tool-choice --tool-call-parser qwen3_coder\n\nrings:\n  runner:\n    plugin: chat\n    params:\n      verifier: modelcard_benchmarks:verify_supergpqa\n      max_tokens: 8192\n      train_max_tokens: [8192, 4096]\n      concurrency: 28\n  curator:\n    plugin: overthink_cure_dpo\n    params: {include_truncation_negatives: true}\n  trainer:\n    plugin: lora_script\n    params:\n      command: >-\n        HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True\n        PATH=$ANYRSI/env/train_overlay/bin:$PATH\n        PYTHONPATH=$ANYRSI/env/train_overlay:$ANYRSI/code/atoll/src:$ANYRSI/code/multibench\n        python3 $ANYRSI/code/level5/qwen35_9b_l5_train.py\n        --base-model {base_model} --data-dir {data_dir} --out-prefix {out_prefix}\n        --checkpoints-root $ANYRSI/checkpoints --metrics-out {metrics_out}\n        --objective-plugin {objective_path} --lora-r {lora_r}\n        --sft-lr {learning_rate} --sft-epochs {epochs}\n        --dpo-lr {dpo_learning_rate} --dpo-epochs {dpo_epochs}\n        --rpo-alpha {rpo_alpha} --dpo-beta {dpo_beta} --max-seq-len 8192 --seed {seed}\n  advisor:\n    plugin: agentic_orchestrator\n    params:\n      max_turns: 14\n      extra_body: {max_tokens: 12288}\n\nloop:\n  run_oneshot: false\n  diagnose_tasks: 60\n  train_budget_per_gen: 220\n  run_seed: 1\n\neval:\n  samples: 2"
    ]
  ],
  "custom": "from atoll import register\nfrom atoll.rings.curators import PassFilterCurator\n\n\n@register(\"curator\", \"short_pass_filter\")\nclass ShortPassFilterCurator(PassFilterCurator):\n    \"\"\"Inherit a built-in ring and change one thing: drop passing trajectories that ran long.\"\"\"\n\n    name = \"short_pass_filter\"\n\n    def __init__(self, *, max_steps: int = 40, **kwargs) -> None:\n        super().__init__(**kwargs)\n        self.max_steps = max_steps\n\n    def _accept_positive(self, rollout, verdict, plan):\n        ok, reason = super()._accept_positive(rollout, verdict, plan)\n        if ok and len(rollout.steps) > self.max_steps:\n            return False, \"too_long\"\n        return ok, reason"
};
