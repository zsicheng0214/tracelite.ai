任务与数据划分
==================

Harbor 任务目录
----------------------------

适配器先查找 ``*/task.toml`` ，没有匹配时再查找 ``*/*/task.toml`` 。它使用任务目录名作为 ID，读取同级的 ``instruction.md`` 和 TOML 元数据。不同子目录中的任务也要使用可区分的 ID。

.. code-block:: text

   tasks/
     algebra-01/
       task.toml
       instruction.md
     algebra-02/
       task.toml
       instruction.md

上面只展示导入时关注的文件。实际使用 Harbor 执行任务还需要该任务的环境、验证脚本和对应运行后端。导入成功不能证明容器可以运行。

训练、留出与封存
----------------------

* ``train`` 用于采样、归因、构造示范和训练。
* ``heldout`` 用于每代比较、准入与诊断。反复根据它做决策会带来选择偏差。
* ``final`` 在开发期间保持封存。冻结方案后，用它比较起始模型和最后获准的模型。

将下面的片段合并到已有配置。通过 ``atoll import`` 导入时，默认 ``final_ratio`` 为 0.2。直接编写 YAML 时，省略该字段会得到 0.0。

.. code-block:: yaml

   benchmark:
     adapter: harbor
     source: ./tasks
     seed: 42
     heldout_ratio: 0.3
     final_ratio: 0.2

对比任务默认读取 ``pair_id`` 与 ``cell`` 。同一对比组的任务一起划分，避免一个变体进入训练、另一个进入评测。因此按题目计数的比例可能偏离目标。检查最终清单里的实际任务和组数。

选择适配器
----------------

容器任务可使用 `Harbor <https://tracelite.ai/atoll/hub/#/plugin/benchmark/harbor>`_ 。成对的环境任务可查看 `EnvArena <https://tracelite.ai/atoll/hub/#/plugin/benchmark/envarena>`_ 。问答数据使用 `QA <https://tracelite.ai/atoll/hub/#/plugin/benchmark/qa>`_ ，并为执行器指定适配评分格式的验证函数。

检查任务来源和近重复内容。只比对 ID 会漏掉改过名字的同一道题。
