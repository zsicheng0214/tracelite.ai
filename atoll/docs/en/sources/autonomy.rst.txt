Autonomy and recursive improvement
========================================================================

Decision boundaries from L0 to L3
------------------------------------------------------------------------

* **L0** executes a human-written process. Measure a fixed recipe here.
* **L1** chooses data generation, selection and mixing. Compare with the human data recipe.
* **L2** also chooses training settings, trainers and existing objectives. Compare with both a fixed recipe and random search.
* **L3** can write and use a new training loss. Compare with the best L2 result.

This fragment limits the scientist to data decisions. Also configure the ``scientist`` model and endpoint and supply a trainer for the student. The advisor plugin's name does not set the autonomy level.

.. code-block:: yaml

   autonomy:
     max_level: L1
     fixed_recipe:
       learning_rate: 1.0e-4
       epochs: 2.0
   rings:
     advisor: level4_scientist

The default ``autonomy.max_level`` is L2. It bounds the available decisions. The actual level follows what the generation executed. Writing a new data filter still counts as L1.

How L4a trains the scientist
--------------------------------------------------------------

#. **Practice.** Compare proposals with a human recipe from matched starting points. Equal student checkpoints make the difference easier to interpret.
#. **Select experience.** Clear wins become demonstrations. Better and worse plans from the same start can form preference pairs. Exclude ambiguous, mentor-assisted or evaluation-related conversations.
#. **Train the scientist.** Update it from decision experience and give the checkpoint a distinct identity.
#. **Examine.** Old and new scientists guide fresh students. Their students' results determine whether the new scientist takes over.

In L4a humans write the procedure for learning from experience. Use a separate evolution specification. The ordinary configuration does not accept ``max_level: L4``.

Test for improvement
----------------------------------------------

These commands belong to distinct stages. The first runs multiple training jobs. Set up the models, training script, data and budget first. For the second, complete independent test runs and list their directories in the test YAML.

.. code-block:: bash

   uv run atoll evolve examples/levels/l4_evolve.yaml
   uv run atoll level-test examples/levels/l4_test.yaml

Keep practice, examination and final test tasks separate. L4 checks two consecutive improvements across three versions. A single student's gain cannot establish recursive improvement.

Interpret a level report
------------------------------------------------------

``PASS`` indicates comparable arms and a gain meeting the test criterion. ``PASS_WITH_MENTOR`` flags mentor availability. ``NOT_SHOWN`` means the evidence is insufficient. ``INVALID`` means a comparability check failed. Start with the stated reason.
