Training backends
======================================

Choose a trainer
--------------------------------------

Use ``noop`` to check the handoff. To update weights, prepare a model and a real training script. Use ``command`` for an external entry point or ``lora_script`` for a LoRA workflow that exports a merged checkpoint.

The runner collects attempts. The trainer consumes curated examples. You can change them independently. Check that the next runner can load the new model before planning multiple generations.

Connect an external script
----------------------------------------------------------

Replace the example ``train.py`` with your entry point and match its arguments. Inspect the resolved configuration before training.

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

The command trainer writes ``dataset.json``, ``recipe.json`` and ``base_checkpoint.json`` in the generation's ``trainer/`` directory. It substitutes the paths and output directory into the command. The script can report checkpoint information in ``checkpoint.json``.

Set ``supports_objective: true`` only when the script can load ``{objective_path}`` and record the actual ``objective_sha256`` in the checkpoint metrics.

Verify the LoRA handoff
----------------------------------------------------

The `LoRA script trainer <https://tracelite.ai/atoll/hub/#/plugin/trainer/lora_script>`_ expects a ``merged_dir`` in training metrics. Verify the path and load the model on the serving side. Multi-turn training requires ``multi_turn`` and a compatible script.

Check sample counts, the actual objective and checkpoint loading with a small batch first. Verify that conversations, reasoning fields and tool calls survive serialization.

Reuse a configuration
------------------------------------------------

The `recipe catalog <https://tracelite.ai/atoll/hub/#/recipes>`_ includes Harbor, Holmes, single-GPU QA and agent examples. Replace local paths before running. Record that the human control in the single-GPU QA example uses ``shortest_correct`` when designing an ablation.
