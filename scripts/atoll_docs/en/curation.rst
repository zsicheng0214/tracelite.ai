From failed attempts to training data
==============================================================================

Four attempts at one question
----------------------------------------------------------------

Suppose four valid attempts share a prompt. The correct answers used 180 and 620 tokens, the wrong answers 220 and 900. Merge this configuration into a training YAML. Disable replay to isolate the current batch.

.. code-block:: yaml

   rings:
     curator:
       plugin: shortest_correct
       params:
         max_per_task: 1
         cross_gen_replay_ratio: 0.0

`shortest_correct <https://tracelite.ai/atoll/hub/#/plugin/curator/shortest_correct>`_ sorts correct answers from shortest to longest and wrong answers in reverse. If all other checks pass, the 180-token answer becomes the supervised demonstration. The preference pair uses it as the chosen answer and the 900-token mistake as the rejected answer.

This rule combines correctness and length preferences. Use the length study in :doc:`evaluation` to check its effect on other tasks.

When every attempt fails
------------------------------------------------------

Without a same-task positive, this curator cannot make that preference pair. The `repair runner <https://tracelite.ai/atoll/hub/#/plugin/runner/branch_repair_reroll>`_ first checks whether any valid attempt solved the task. It can append a bounded number of retries for unsolved training tasks.

Where Holmes intervenes
----------------------------------------------------

.. code-block:: bash

   uv run atoll config -c examples/holmes_attribution.yaml

#. The repair wrapper in R3 consults the training judge. `Holmes <https://tracelite.ai/atoll/hub/#/plugin/judge/holmes_attribution>`_ selects a question for an eligible failure and preserves its score.
#. The proposed investigation and the diagnosed first error are recorded separately. Choosing a step to investigate does not establish that it caused the failure.
#. The main loop scores the combined attempts. The ``repair_dehint_step`` curator removes extra feedback when building training examples to avoid teaching a dependency on hints unavailable at evaluation.

The example uses ``mock`` and ``noop`` to exercise the interfaces. Evaluation explicitly uses ``harbor_test`` and ``mock``. To isolate the value of a suggestion, compare retries with and without it under matched prefixes, states and remaining budgets.

Check replay and duplicates
------------------------------------------------------------

The dataset can contain positives from earlier generations. Separate fresh demonstrations, replayed examples and same-task pairs when measuring the contribution of new sampling. Inspect ``cross_gen_pool.jsonl`` at the experiment root and check each example's source generation and rollout ID.
