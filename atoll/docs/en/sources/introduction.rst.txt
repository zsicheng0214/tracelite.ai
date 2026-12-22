Introduction
============================

What can an experiment tell you?
----------------------------------------------------------------------

Suppose a math student often reaches its output limit before writing an answer. Would selecting the shortest correct demonstration per problem help on new questions? Start two runs from the same weights, tasks and evaluation policy. Change only the selection rule.

Track accuracy and the share of unfinished attempts together. If the gain disappears with a larger budget, distinguish finishing sooner from solving more problems. See :doc:`evaluation`.

Student, scientist and engine
----------------------------------------------------------------

The **student** attempts tasks and receives training. A candidate checkpoint is the main product of a training generation.

The **scientist** designs experiments within a fixed scope. It may start from the same weights as the student. A rule-based advisor can run without a scientist model.

The **engine** invokes the plugins, enforces the decision boundary and saves the evidence for each generation. The scientist cannot change the evaluation split or admission rules.

Improving the student and the scientist
------------------------------------------------------------------------------------

``Gen 0`` establishes a baseline. Subsequent generations collect attempts, train the student and evaluate candidates. To measure the value of the decisions, compare the student with controls such as a human recipe or random search.

At L4a the scientist learns from its own past decisions. New and old scientists guide matched students. Their students' results provide the comparison. See :doc:`autonomy`.

Reading paths
--------------------------------

* To trace an attempt into a training example, see :doc:`loop` and :doc:`curation`.
* With a dataset in hand, check :doc:`datasets` before setting up :doc:`training`.
* Find an implementation in the `Plugin Hub <https://tracelite.ai/atoll/hub/>`_ or explore the public `Atoll Live <https://tracelite.ai/atoll/>`_ observatory.
