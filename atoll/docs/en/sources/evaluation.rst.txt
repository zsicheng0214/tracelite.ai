Evaluation and generalization
==============================================================

Fix the comparison
------------------------------------------

Use identical tasks, prompts, verifiers, sample counts and output budgets. Keep training-only hints and repairs out of evaluation. With the default ``eval.rerun_baseline``, the engine evaluates the baseline alongside the candidate in each generation.

Held-out admissions affect subsequent training. To assess transfer, reserve a sealed split or other tasks isolated before development.

Measure noise and admission
------------------------------------------------------------

Evaluate an existing baseline repeatedly. The example uses the mock quickstart config. Switch to your actual run for measurement.

.. code-block:: bash

   uv run atoll noise -c first.yaml --gen 0 --repeats 3
   uv run atoll doctor -c first.yaml

The `paired statistical gate <https://tracelite.ai/atoll/hub/#/plugin/gate/paired_stat>`_ compares matched units. Inspect pair counts, the interval on the difference and the measured noise. A change from 40% to 43% is a gain of three percentage points.

Control for output length
--------------------------------------------------------

Prepare a working ``qa.yaml`` for question answering. Replace both model paths and allow enough context for the prompt and maximum output.

.. code-block:: bash

   uv run atoll token-caps -c qa.yaml \
     --models base=/models/base candidate=/models/candidate \
     --caps 8192,16384,30000 --samples 1

``token-caps`` generates the requested number of answers per model at the largest cap on held-out questions. It scores the same answers at smaller caps. These numbers are example budgets, not universal benchmark limits.

* **Finished** requires completion tokens within the cap and a finish reason other than ``length``.
* **Passed** also requires at least 1 raw reward. Infrastructure failures and missing rewards are excluded from valid records.
* **Interpretation** depends on accuracy and unfinished rates together. A narrowing lead at larger budgets suggests that earlier completion may explain part of the gain. Test separate long-reasoning tasks before drawing conclusions about lost ability.

Use the sealed split
----------------------------------------------

Freeze the experiment before running the following command on a configuration with a final split. It compares the baseline with the last admitted checkpoint.

.. code-block:: bash

   uv run atoll final -c atoll.yaml

Use ``--base-only`` to record a baseline if no candidate was admitted. Retain failed and invalid attempts and report actual coverage. Repeated selection using final scores compromises independence.
