七环训练闭环
================

Gen 0 建立基线
--------------------------

一代实验开始前，引擎先确定任务划分并保存起始模型引用。Gen 0 不更新权重。若设置 ``loop.diagnose_tasks`` ，初始模型会额外尝试一批训练题，让第一份计划可以参考真实失败。

基线评测结束后，顾问提出下一代计划。查看 `交互演示 <https://tracelite.ai/atoll/framework/#loop>`_ 可以逐步跟踪数据。

训练代的执行顺序
----------------------

环号标识接口。生成轨迹之后才能对它判分，因此抽样的 R3 先于判分的 R2。

.. list-table::
   :header-rows: 1
   :widths: 26 40 34

   * - 环节
     - 本环负责什么
     - 输出
   * - R1 任务生成
     - 根据计划从训练题池选题或构造变体
     - ``TaskBatch``
   * - R3 轨迹采样
     - 让学生尝试任务，记录回答与工具调用
     - ``RolloutRecord``
   * - R2 判分与归因
     - 确定尝试是否有效，判分并按需附加诊断
     - ``Verdict``
   * - R4 数据筛选
     - 匹配轨迹与判分，整理示范和偏好对
     - ``CuratedDataset``
   * - R5 权重训练
     - 把数据、配方与起始权重交给训练后端
     - ``CheckpointRef``
   * - R6 评测准入
     - 比较候选与基线，应用预先固定的准入规则
     - ``GateReport``
   * - R7 科研决策
     - 从报告制定下一代方案，再由引擎检查权限
     - ``NextGenPlan``

跟踪一条轨迹
------------------

从 ``gen_1/rollouts/train.jsonl`` 找到一次尝试的 ``rollout_id`` ，用同一标识匹配 ``verdicts/train.jsonl`` 。再看 ``curated/dataset.json`` 中的样本统计与数据路径。一个任务可以有多次尝试，只用 ``task_id`` 无法确定哪条轨迹进入训练。

追溯决策
--------------

.. code-block:: bash

   uv run atoll inspect -c first.yaml --gen 1
   uv run atoll levels -c first.yaml

``inspect`` 查看准入与计划，``levels`` 查看实际决策等级。模型没有提交方案时，程序可能回退到人工规则。报告模型决策的作用前，先检查该代的决策来源和被拦下的改动。
