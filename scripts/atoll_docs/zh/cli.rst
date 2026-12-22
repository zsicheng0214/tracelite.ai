命令行速查
==============

发现命令与检查配置
------------------------

.. code-block:: bash

   uv run atoll --help
   uv run atoll import --help
   uv run atoll plugins --kind judge
   uv run atoll config -c first.yaml

``plugins`` 支持按类型筛选。使用 ``-c`` 可以加载该 YAML 声明的本地插件。``config`` 输出合并继承关系后的配置。分享配置前请移除私有路径和凭据。

运行与检查
----------------

``loop -c first.yaml --generations 1`` 执行基线和一个训练代。下列检查以已有运行目录为前提。

.. code-block:: bash

   uv run atoll inspect -c first.yaml --gen 1
   uv run atoll levels -c first.yaml
   uv run atoll doctor -c first.yaml

``inspect`` 读取本代准入报告，``levels`` 显示实际选择，``doctor`` 的退出码可以用于自动化检查。``doctor`` 返回 1 时应查看失败项。

单步调试与评测
--------------------

.. code-block:: bash

   uv run atoll step --help
   uv run atoll noise --help
   uv run atoll token-caps --help
   uv run atoll final --help

``step`` 要求环节、配置与代号。例如 ``step curate -c first.yaml --gen 1`` 需要前序轨迹与判分。它会执行相应步骤，调试时请用独立的运行目录。

``noise`` 在同一检查点上重复评测。``token-caps`` 比较输出预算。``final`` 打开封存集，详见 :doc:`evaluation` 。

科研实验命令
------------------

.. code-block:: bash

   uv run atoll practice --help
   uv run atoll repeat --help
   uv run atoll evolve --help
   uv run atoll level-test --help

``practice`` 比较同一起点上的多个方案。``repeat`` 重复运行一个实验组并分别做最终评测。``evolve`` 按规格训练科研模型。``level-test`` 读取已完成的实验进行判断。后两者使用位置参数指定 YAML 文件。
