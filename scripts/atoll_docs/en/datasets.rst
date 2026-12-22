Tasks and data splits
==============================================

Harbor directories
------------------------------------------

The adapter looks for ``*/task.toml`` first. If none are found it looks for ``*/*/task.toml``. The directory name becomes the task ID. It reads the adjacent ``instruction.md`` and TOML metadata. Keep IDs distinct across nested folders.

.. code-block:: text

   tasks/
     algebra-01/
       task.toml
       instruction.md
     algebra-02/
       task.toml
       instruction.md

This shows only the files of interest during import. Executing Harbor tasks also needs the task environment, verification scripts and a working backend. A successful import alone cannot establish container readiness.

Training, held-out and sealed tasks
----------------------------------------------------------------------------

* ``train`` supplies attempts, attribution records, demonstrations and training examples.
* ``heldout`` is used for comparison, admission and diagnostics. Repeated selection on these tasks can introduce bias.
* ``final`` stays sealed during development. Compare the starting model and last admitted model here once the plan is frozen.

Merge this fragment into an existing configuration. The CLI importer defaults to ``final_ratio: 0.2``. Omitting that field in a hand-written configuration gives 0.0.

.. code-block:: yaml

   benchmark:
     adapter: harbor
     source: ./tasks
     seed: 42
     heldout_ratio: 0.3
     final_ratio: 0.2

For contrast tasks the default metadata keys are ``pair_id`` and ``cell``. Members of a pair stay together. The resulting fractions by task count can differ from the requested ratios. Inspect the actual group and task counts in the split manifest.

Choose an adapter
----------------------------------------

Use `Harbor <https://tracelite.ai/atoll/hub/#/plugin/benchmark/harbor>`_ for container tasks, `EnvArena <https://tracelite.ai/atoll/hub/#/plugin/benchmark/envarena>`_ for paired environments or `QA <https://tracelite.ai/atoll/hub/#/plugin/benchmark/qa>`_ for question sets. Match the runner's verifier to the answer format.

Check provenance and near duplicates. An ID comparison alone can miss a renamed copy of a question.
