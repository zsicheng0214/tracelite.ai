Troubleshooting
==================================

No tasks imported
----------------------------------------

Pass the parent of the task collection to ``import``. The adapter looks one or two levels down for ``task.toml``. In mixed-depth layouts a shallow match prevents the deeper scan.

Scores changed but weights did not
--------------------------------------------------------------------------

Check for a ``noop`` trainer or a ``mock`` runner. Also verify the checkpoint loaded at the evaluation endpoint. For live generation, measure repeat variability as described in :doc:`evaluation`.

No preference pairs after curation
--------------------------------------------------------------------------

Check that the verdicts match the attempt IDs. Look for eligible positive and negative completions on the same problem and inspect duplicates, filters and empty responses. Correct-only tasks can still yield demonstrations. For an unsolved task, inspect the `repair workflow <https://tracelite.ai/atoll/hub/#/plugin/runner/branch_repair_reroll>`_.

The cap is L2 but the report says L0
------------------------------------------------------------------------------

The cap limits permission. Check whether the advisor uses rules, whether the model committed a plan and whether its executed values differed from the human recipe. Without an effective choice, a score change cannot be attributed to model decision-making.

The next generation or final report is missing
--------------------------------------------------------------------------------------------------

Inspect the preceding ``gate_report.json`` and ``loop.stop_on_gate_fail``. The default policy can stop after a rejection. A final report also needs a reserved split and an explicit ``final`` run. Keep tasks used during development out of the sealed split.

A source link returns 404
--------------------------------------------------------

The Atoll repository requires GitHub access. Check your account and the selected revision. Explanations, parameters and YAML examples in these docs and the `Plugin Hub <https://tracelite.ai/atoll/hub/>`_ are available independently.
