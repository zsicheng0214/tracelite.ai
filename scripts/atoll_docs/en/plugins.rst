Plugin development
========================================

Find an interface
----------------------------------------

There are 41 built-in plugins across seven training rings and three infrastructure categories covering adapters, comparators and engines. Browse parameters, input and output types, related tests and YAML fragments in the `Plugin Hub <https://tracelite.ai/atoll/hub/>`_.

.. code-block:: bash

   uv run atoll plugins --kind curator
   uv run atoll plugins --json

The registry resolves a kind and a name. Choose an interface and then an implementation. Ring 4 uses the ``curator`` kind with options such as ``pass_filter`` and ``shortest_correct``.

Write a curator
------------------------------------

Save this example as ``local_curator.py``. It preserves the parent checks and rejects positive examples longer than 40 action steps. A step count measures something different from completion tokens.

.. code-block:: python

   from atoll import register
   from atoll.rings.curators import PassFilterCurator


   @register("curator", "bounded_steps")
   class BoundedSteps(PassFilterCurator):
       name = "bounded_steps"

       def _accept_positive(self, rollout, verdict, plan):
           ok, reason = super()._accept_positive(rollout, verdict, plan)
           if ok and len(rollout.steps) > 40:
               return False, "step_limit"
           return ok, reason

This example overrides an internal method. Check its signature and rerun regression tests after upgrades.

Register and verify
--------------------------------------------

Create ``bounded.yaml`` beside the ``first.yaml`` from the :doc:`quickstart`. Put the plugin file in the same directory. Plugin file paths resolve relative to the declaring configuration.

.. code-block:: yaml

   extends: first.yaml
   experiment: bounded_steps_demo
   plugins:
     - local_curator.py
   rings:
     curator: bounded_steps

.. code-block:: bash

   uv run atoll config -c bounded.yaml
   uv run atoll plugins --kind curator -c bounded.yaml

Confirm that ``bounded_steps`` appears. Test valid examples with 40 and 41 steps on a fixed batch, and check that previously invalid samples still fail. Load only trusted local plugins.
