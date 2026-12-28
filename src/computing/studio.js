// Original extension projects connecting several units to one historical idea.
export const studio = [
  {
    end: 2,
    name: "Build a paper computer",
    person: "Ada Lovelace",
    idea: "In her 1843 notes on the Analytical Engine, Lovelace laid out a sequence of operations for computing Bernoulli numbers. Borrow the method of tracing intermediate values.",
    spec: "Draw four storage columns called A, B, C and output. Write a numbered program to double A, add B and save the answer. Exchange the sheet with a reader who may only follow the written steps. Repeat with unsigned eight-bit registers and record any carry beyond the eighth bit.",
    check:
      "With A = 9 and B = 5 the result should be 23. With A = 130 and B = 5 the exact result is 265. An eight-bit register holds 9 after wrapping. Show where the first carry occurs.",
  },
  {
    end: 7,
    name: "Measure two search strategies",
    person: "Edsger Dijkstra",
    idea: "Dijkstra’s work on structured programming and reasoning about programs puts correctness alongside implementation. State what must be true at the top of every loop.",
    spec: "Implement a linear scan and adapt the binary search example in Labs. Define an absent result. Compare the number of item inspections on sorted arrays of length 8, 64 and 512. Test first, middle, last and missing keys. Repeat with duplicates and document whether any matching index is acceptable.",
    check:
      "A linear scan can inspect all 512 positions. Binary search using an inclusive interval and midpoint floor needs at most ten inspections. Prove that each step shrinks the interval, then explain when sorting first could cost more than a scan.",
  },
  {
    end: 10,
    name: "Design a four-bit calculator",
    person: "Claude Shannon",
    idea: "Shannon showed how Boolean algebra could describe networks of switching circuits. Translate between a truth table, a Boolean expression and a physical design.",
    spec: "Connect four full adders from least significant to most significant. Use their carry chain. Add a selector that chooses either the sum or bitwise XOR. Draw wires for every bit and write a Python reference model. Compare your design against all 16 × 16 input pairs for both modes.",
    check:
      "For 9 and 7, addition returns 0000 with carry 1. XOR returns 1110. Check 512 input and mode combinations. Account for how many carry stages a change in the lowest bit can cross.",
  },
  {
    end: 14,
    name: "Compile a tiny language",
    person: "Grace Hopper",
    idea: "Hopper’s A-0 system helped automate the assembly of programs from reusable routines. Explore the broader idea of translating human instructions into machine operations.",
    spec: "Define a grammar for integers, addition, multiplication and parentheses. Write a scanner, parse expressions into trees and emit instructions for a stack machine. Add source positions so a learner can locate a missing operand. Compare a direct tree evaluator with your instruction interpreter.",
    check:
      "The expressions 2 + 3 * 4 and (2 + 3) * 4 must give 14 and 20. Reject 2 + * 3 at the unexpected token. On every valid example, require exactly one value at the end of the stack.",
  },
  {
    end: 15,
    name: "Compare a model with a baseline",
    person: "Arthur Samuel",
    idea: "Samuel’s checkers experiments explored how a program could improve with experience. Build an evaluation in which evidence can overturn your preferred model.",
    spec: "Generate 40 fictional distance and travel-time pairs with a little variation. Use 24 to fit a slope and intercept, 8 to choose a learning rate and 8 to evaluate once at the end. Compare against always predicting the training mean. Keep a log of loss after each update.",
    check:
      "Report the held-out errors for both models even if the simpler method wins. A test-set estimate used to tune the model is no longer an independent final test. Repeat with data where distance has no effect and explain the result.",
  },
  {
    end: 18,
    name: "Distinguish a Bell pair from a mixture",
    person: "Richard Feynman",
    idea: "Feynman proposed using quantum systems to simulate physics. Ask which experiment would reveal a difference between two models that make the same first prediction.",
    spec: "Prepare the Bell pair in the simulator. Compare its probabilities with a classical coin that prepares either 00 or 11. Apply H to both qubits of the Bell pair. For the mixture, simulate 00 and 11 separately with H on both and average their probabilities with equal weights. Record the predicted and sampled distributions.",
    check:
      "Both preparations begin with matching bit pairs. After both H gates, the Bell pair still gives only 00 and 11. The mixture gives 25% for each pair. Explain why you average probabilities for the mixture while the Bell circuit combines amplitudes before squaring. State why the simulator cannot establish real hardware performance.",
  },
];
