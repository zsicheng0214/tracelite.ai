快速开始
============

安装与检查
----------------

需要 Python 3.11 或更高版本、Git 和 uv。Atoll 的代码仓库目前为私有，克隆和查看源码需要访问权限。文档与 `插件中心 <https://tracelite.ai/atoll/hub/>`_ 可公开浏览。

.. code-block:: bash

   git clone https://github.com/TraceLite-AI/atoll.git
   cd atoll
   uv sync --extra dev
   uv run atoll plugins

确认输出中能找到 ``mock`` 、 ``noop`` 和 ``holdout`` 。后续命令都在仓库根目录运行。已有本地副本时，可跳过克隆。

从 Harbor 导入任务
--------------------------------

将路径替换为包含多个独立任务组的目录。为示例选择未使用过的实验名和配置文件名，避免与已有运行混用。

.. code-block:: bash

   uv run atoll import /path/to/harbor/tasks \
     --experiment first_loop --preset minimal --runner mock \
     --heldout-ratio 0.3 --final-ratio 0.2 --out first.yaml
   uv run atoll config -c first.yaml

导入成功时，终端会显示任务数和配置路径。查看展开的配置，确认 ``benchmark.source`` 指向正确路径，``rings.runner`` 选择了 ``mock`` ，训练器为 ``noop`` 。

跑通一代
--------------

.. code-block:: bash

   uv run atoll loop -c first.yaml --generations 1
   uv run atoll inspect -c first.yaml --gen 1
   uv run atoll doctor -c first.yaml

首条命令建立 Gen 0 基线，再执行 Gen 1。即使候选没有被接纳，也可以检查准入报告。``doctor`` 检查当前配置、划分和运行记录。逐条阅读警告，定位缺失项。

.. note::

   模拟运行器生成尝试，空训练器不更新权重。这里的分数仅用于核对执行流程，不能用来报告模型能力。

检查产物
--------------

默认输出根目录是 ``.atoll/runs/first_loop/`` 。先查看 ``split_manifest.json`` ，再打开 ``gen_1/gate_report.md`` 查看准入理由。若生成了后续计划，检查 ``gen_1/next_gen_plan.yaml`` 。

想知道一次失败能否变成训练数据，继续阅读 :doc:`curation` 。切换到实际训练前，请阅读 :doc:`training` 。
