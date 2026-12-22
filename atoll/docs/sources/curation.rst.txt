从失败轨迹到训练样本
========================

一道题的四次尝试
----------------------

假设四次有效尝试共用同一个提示。正确答案分别使用 180 和 620 个 token，错误答案分别使用 220 和 900 个 token。把下面的配置合并到训练 YAML，先关闭跨代回放以便观察当前批次。

.. code-block:: yaml

   rings:
     curator:
       plugin: shortest_correct
       params:
         max_per_task: 1
         cross_gen_replay_ratio: 0.0

`shortest_correct <https://tracelite.ai/atoll/hub/#/plugin/curator/shortest_correct>`_ 将正确回答按长度升序排列、错误回答按长度降序排列。假定四条轨迹都满足其余筛选条件，监督示范会选 180 个 token 的回答，偏好对以该回答为 chosen，以 900 个 token 的错误回答为 rejected。

这条规则同时引入正确性与长度偏好。用 :doc:`evaluation` 中的长度对照检查它对其他任务的影响。

全部尝试都失败时
----------------------

只有失败轨迹时，上述筛选器缺少同题正例，不能直接生成这类偏好对。可以先让 `分支修复运行器 <https://tracelite.ai/atoll/hub/#/plugin/runner/branch_repair_reroll>`_ 检查任务是否已被任何有效尝试解决。对于尚未解出的训练题，它可以在限定次数内追加修复尝试。

Holmes 的介入位置
------------------------------

.. code-block:: bash

   uv run atoll config -c examples/holmes_attribution.yaml

#. R3 的修复器先调用训练侧判题器。`Holmes <https://tracelite.ai/atoll/hub/#/plugin/judge/holmes_attribution>`_ 对符合条件的失败轨迹选择一个可调查的问题，并保留原有评分。
#. 建议的调查位置与诊断出的首次错误分别记录。建议调查某一步，不代表已经证明该步导致失败。
#. 原始轨迹和修复尝试交回主流程判分。``repair_dehint_step`` 在构造训练样本时清理额外提示，避免学生依赖评测时得不到的帮助。

示例用 ``mock`` 和 ``noop`` 验证接线，评测侧显式使用 ``harbor_test`` 与 ``mock`` 。想测量建议的净贡献，应在相同前缀、状态与剩余预算下比较有建议和无建议的重试。

检查回放与重复样本
------------------------

筛选结果可能包含先前代的正例。统计新采样贡献时，区分本代示范、跨代回放和同题偏好对。可检查实验根目录里的 ``cross_gen_pool.jsonl`` ，再对照样本的来源代与轨迹标识。
