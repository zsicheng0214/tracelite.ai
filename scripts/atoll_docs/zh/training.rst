接入训练后端
================

选择训练器
----------------

``noop`` 适合检查链路。要更新学生权重，先准备模型和可用的训练脚本。通用脚本可以接 ``command`` ，需要按约定导出合并权重的 LoRA 流程可查看 ``lora_script`` 。

容器任务的执行器负责采集轨迹，训练器消费筛选后的样本。这两个组件可以独立更换。确认新模型能被下一代执行器加载，再安排多代实验。

连接外部脚本
------------------

下面的 ``train.py`` 是占位名称。改成你已有的入口，并使参数名与脚本一致。合并配置后，在真实训练前检查展开结果。

.. code-block:: yaml

   rings:
     trainer:
       plugin: command
       params:
         command: >-
           python train.py
           --dataset "{dataset_json}"
           --recipe "{recipe_json}"
           --base "{base_checkpoint_json}"
           --out "{out_dir}"

``command`` 在当代的 ``trainer/`` 目录中写入 ``dataset.json`` 、``recipe.json`` 和 ``base_checkpoint.json`` 。示例中的四个占位符会被替换为实际文件路径与输出目录。脚本可通过 ``checkpoint.json`` 交还检查点信息。

使用自定义训练损失时，只有脚本能加载 ``{objective_path}`` 并将实际使用的 ``objective_sha256`` 写入检查点指标，才应声明 ``supports_objective: true`` 。

验证 LoRA 交接
--------------------------

`LoRA 脚本训练器 <https://tracelite.ai/atoll/hub/#/plugin/trainer/lora_script>`_ 要求脚本在训练指标中返回 ``merged_dir`` 。检查路径是否存在、推理端是否能读到模型。多轮训练需要开启 ``multi_turn`` ，并使用理解该格式的脚本。

先用少量样本检查训练数据数量、所用目标和模型加载。多轮对话、推理字段与工具调用需要在写入和读取后保持一致。

复用现有配置
------------------

`配置示例 <https://tracelite.ai/atoll/hub/#/recipes>`_ 提供 Harbor、Holmes、单卡问答与智能体练习配置。下载后先替换示例路径。单卡问答示例的人工对照使用 ``shortest_correct`` ，做消融时要记录这个选择。
