Quickstart
========================

Install and inspect
--------------------------------------------

Use Python 3.11 or newer, Git and uv. Access to the private Atoll repository is required to clone the code or open source links. The documentation and `Plugin Hub <https://tracelite.ai/atoll/hub/>`_ are public.

.. code-block:: bash

   git clone https://github.com/TraceLite-AI/atoll.git
   cd atoll
   uv sync --extra dev
   uv run atoll plugins

Check the output for ``mock``, ``noop`` and ``holdout``. Run subsequent commands from the repository root. Skip cloning if you have a checkout.

Import Harbor tasks
--------------------------------------------

Replace the path with a directory containing several independent task groups. Use a fresh experiment name and configuration filename to keep existing runs intact.

.. code-block:: bash

   uv run atoll import /path/to/harbor/tasks \
     --experiment first_loop --preset minimal --runner mock \
     --heldout-ratio 0.3 --final-ratio 0.2 --out first.yaml
   uv run atoll config -c first.yaml

A successful import prints a task count and the configuration path. In the resolved configuration, check ``benchmark.source``, the ``mock`` runner and the ``noop`` trainer.

Run one generation
------------------------------------------

.. code-block:: bash

   uv run atoll loop -c first.yaml --generations 1
   uv run atoll inspect -c first.yaml --gen 1
   uv run atoll doctor -c first.yaml

The first command establishes Gen 0 and runs Gen 1. Review the gate report even when the candidate is rejected. The doctor checks configuration, split integrity and run records. Follow up on any warnings.

.. note::

   The mock runner simulates attempts. The noop trainer leaves the weights unchanged. These scores only exercise the workflow and cannot establish model performance.

Check the artifacts
--------------------------------------------

By default, the example writes to ``.atoll/runs/first_loop/``. Start with ``split_manifest.json``. Read the admission rationale in ``gen_1/gate_report.md``. If a plan was produced, inspect ``gen_1/next_gen_plan.yaml``.

Read :doc:`curation` to trace a failure into a training example, or :doc:`training` before starting a real run.
