The seven-ring loop
==========================================

Establish the baseline
--------------------------------------------------

The engine fixes the task split and records a reference to the initial checkpoint. Gen 0 makes no weight update. With ``loop.diagnose_tasks`` enabled, the base model also attempts some training tasks to inform the first plan.

The advisor proposes the next generation after baseline evaluation. Follow the `interactive walkthrough <https://tracelite.ai/atoll/framework/#loop>`_ to see the handoffs.

Execution order
------------------------------------

Ring numbers identify interfaces. R3 collects the trajectories that R2 scores, so sampling comes first.

.. list-table::
   :header-rows: 1
   :widths: 25 42 33

   * - Ring
     - Responsibility
     - Output
   * - R1 Tasks
     - Choose training tasks or generate variants.
     - ``TaskBatch``
   * - R3 Rollouts
     - Record attempts, answers and tool use.
     - ``RolloutRecord``
   * - R2 Judging
     - Establish validity, score and optionally diagnose.
     - ``Verdict``
   * - R4 Curation
     - Match verdicts to attempts and prepare examples.
     - ``CuratedDataset``
   * - R5 Training
     - Pass the dataset, recipe and starting weights to a backend.
     - ``CheckpointRef``
   * - R6 Admission
     - Apply the fixed comparison rule to candidate and baseline.
     - ``GateReport``
   * - R7 Planning
     - Propose a plan for the engine to check against permissions.
     - ``NextGenPlan``

Trace one attempt
----------------------------------------

Take a ``rollout_id`` from ``gen_1/rollouts/train.jsonl`` and find it in ``verdicts/train.jsonl``. Inspect the counts and paths in ``curated/dataset.json``. Multiple attempts can share a ``task_id``, so a task ID alone cannot identify a selected example.

Trace a decision
--------------------------------------

.. code-block:: bash

   uv run atoll inspect -c first.yaml --gen 1
   uv run atoll levels -c first.yaml

Use ``inspect`` for admission and the next plan. Use ``levels`` for the actual level of each decision. A human rule can take over if the model submits no plan. Check its origin and any withheld changes before crediting the model.
