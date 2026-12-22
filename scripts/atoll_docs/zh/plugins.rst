插件开发
============

查找接口
--------------

当前版本有 41 个内置插件，分布在七个训练环节和基准接入、统计比较、运行引擎三类基础组件。`插件中心 <https://tracelite.ai/atoll/hub/>`_ 提供参数、输入输出、测试入口与 YAML 片段。

.. code-block:: bash

   uv run atoll plugins --kind curator
   uv run atoll plugins --json

插件通过类型和注册名定位。先选接口，再确定实现。例如 R4 的类型是 ``curator`` ，可选实现包括 ``pass_filter`` 和 ``shortest_correct`` 。

编写筛选器
----------------

把下面的示例存成 ``local_curator.py`` 。它先保留父类检查，再排除超过 40 个动作步骤的正例。这个条件限制步骤数，与限制生成 token 数含义不同。

.. code-block:: python

   from atoll import register
   from atoll.rings.curators import PassFilterCurator


   @register("curator", "bounded_steps")
   class BoundedSteps(PassFilterCurator):
       name = "bounded_steps"

       def _accept_positive(self, rollout, verdict, plan):
           ok, reason = super()._accept_positive(rollout, verdict, plan)
           if ok and len(rollout.steps) > 40:
               return False, "step_limit"
           return ok, reason

这个示例覆盖当前版本的内部方法。升级后应重新核对签名并运行回归测试。

注册与验证
----------------

在 :doc:`quickstart` 生成的 ``first.yaml`` 旁创建 ``bounded.yaml`` ，把插件文件也放到同一目录。``plugins`` 中的文件路径相对声明它的配置文件解析。

.. code-block:: yaml

   extends: first.yaml
   experiment: bounded_steps_demo
   plugins:
     - local_curator.py
   rings:
     curator: bounded_steps

.. code-block:: bash

   uv run atoll config -c bounded.yaml
   uv run atoll plugins --kind curator -c bounded.yaml

确认输出包含 ``bounded_steps`` 。再用固定的小批轨迹检查 40 步和 41 步的边界，以及原本不合格的样本是否仍被剔除。只有受信任的本地插件才应载入实验。
