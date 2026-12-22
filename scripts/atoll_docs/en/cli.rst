CLI reference
==============================

Discover commands and inspect configuration
--------------------------------------------------------------------------------------------

.. code-block:: bash

   uv run atoll --help
   uv run atoll import --help
   uv run atoll plugins --kind judge
   uv run atoll config -c first.yaml

Filter ``plugins`` by kind. Include ``-c`` to load local plugins listed by a configuration. The ``config`` command resolves inheritance. Remove credentials and private paths before sharing configurations.

Run and inspect
------------------------------------

``loop -c first.yaml --generations 1`` runs the baseline and one training generation. These checks assume that the run exists.

.. code-block:: bash

   uv run atoll inspect -c first.yaml --gen 1
   uv run atoll levels -c first.yaml
   uv run atoll doctor -c first.yaml

Use ``inspect`` for a gate report and ``levels`` for actual choices. The exit code from ``doctor`` supports automation. Check failed items if it returns 1.

Single-step debugging and evaluation
------------------------------------------------------------------------------

.. code-block:: bash

   uv run atoll step --help
   uv run atoll noise --help
   uv run atoll token-caps --help
   uv run atoll final --help

The ``step`` command requires a ring, configuration and generation. For instance, ``step curate -c first.yaml --gen 1`` needs earlier attempts and verdicts. It executes a step, so debug in a separate run directory.

Use ``noise`` to evaluate one checkpoint repeatedly, ``token-caps`` to compare output budgets and ``final`` to open the sealed split. See :doc:`evaluation`.

Scientist experiments
------------------------------------------------

.. code-block:: bash

   uv run atoll practice --help
   uv run atoll repeat --help
   uv run atoll evolve --help
   uv run atoll level-test --help

Use ``practice`` to compare plans from one start. The ``repeat`` command runs one arm repeatedly and opens each run's final split. Use ``evolve`` to train a scientist and ``level-test`` to judge completed runs. These last two commands take their YAML file as a positional argument.
