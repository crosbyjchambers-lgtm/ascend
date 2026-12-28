export const tracks = [
  "Foundations",
  "Computer science",
  "Computer engineering",
  "Systems & AI",
  "Quantum computing",
];
export function parseCourse(raw, links) {
  return raw
    .trim()
    .split(/\r?\n\r?\n/)
    .map((block, index) => {
      const [meta, brief, ...rows] = block
        .split(/\r?\n/)
        .map((line) => line.split("|"));
      const [title, source, teacher, aim] = meta,
        [project, ...tasks] = brief;
      const track =
        tracks[
          index < 2 ? 0 : index < 7 ? 1 : index < 10 ? 2 : index < 15 ? 3 : 4
        ];
      const id = index + 1;
      const lessons = rows.map(
        (
          [name, body, example, question, right, wrong, other, explain, code],
          i,
        ) => ({
          id: id + "." + (i + 1),
          unit: id,
          name,
          body,
          example,
          question,
          right,
          wrong,
          other,
          explain,
          code: code?.replaceAll("~", "\n"),
        }),
      );
      return {
        title,
        teacher,
        url: links[source],
        aim,
        track,
        id,
        project,
        tasks,
        lessons,
      };
    });
}
export function deck(lessons) {
  return lessons.flatMap((l) => [
    {
      id: l.id + "a",
      front: l.name,
      back: l.body,
      hint: "Explain the idea from memory",
      unit: l.unit,
    },
    {
      id: l.id + "b",
      front: l.question,
      back: l.right + " — " + l.explain,
      hint: l.example,
      code: l.code,
      unit: l.unit,
    },
  ]);
}
export function bits(n) {
  return {
    signed: n < 128 ? n : n - 256,
    hex: n.toString(16).padStart(2, "0").toUpperCase(),
    binary: n.toString(2).padStart(8, "0"),
  };
}
export function adder(a, b, c) {
  const first = a ^ b;
  return {
    first,
    carry1: a & b,
    carry2: first & c,
    sum: first ^ c,
    carry: (a & b) | (first & c),
  };
}
// Basis order is AB = 00, 01, 10, 11. All supported gates have real entries.
export function simulate(gates) {
  let v = [1, 0, 0, 0];
  for (const gate of gates) {
    const mask = gate[1] === "A" ? 2 : 1;
    const next = v.slice();
    for (let i = 0; i < 4; i++) {
      if (gate === "CX") {
        next[i] = v[i & 2 ? i ^ 1 : i];
        continue;
      }
      if (gate[0] === "X") next[i] = v[i ^ mask];
      if (gate[0] === "Z" && i & mask) next[i] = -v[i];
      if (gate[0] === "H")
        next[i] = (v[i ^ mask] + (i & mask ? -v[i] : v[i])) * Math.SQRT1_2;
    }
    v = next;
  }
  return v;
}
export function sample(v, n) {
  const counts = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) {
    let draw = Math.random();
    for (let j = 0; j < 4; j++) {
      draw -= v[j] * v[j];
      if (draw < 0 || j === 3) {
        counts[j]++;
        break;
      }
    }
  }
  return counts;
}
