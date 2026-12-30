// Practice problems use invented situations. These exercises score choices,
// never a learner's personality or another person's motives.
export const labs = [
  [
    "Who has influence?",
    "Map the different kinds of power behind one decision.",
  ],
  [
    "The rehearsal deal",
    "Build an agreement that beats both groups’ other options.",
  ],
  [
    "Confidence check",
    "Compare how sure you feel with how often you’re right.",
  ],
  ["Under pressure", "Choose which information to verify before acting."],
  ["Charisma studio", "Draft a short speech and rehearse it against a timer."],
  [
    "The second meeting",
    "Lead through disagreement and see the consequences a week later.",
  ],
];
export const people = [
  [
    "Rae",
    "Coordinator",
    "Sets the official schedule and signs off on any room change.",
  ],
  [
    "Devi",
    "Sound engineer",
    "Has tested every speaker and knows which rooms suit a live recording.",
  ],
  [
    "Max",
    "Club liaison",
    "The only person who attends both the radio and theater club meetings.",
  ],
  [
    "Tess",
    "Volunteer",
    "New members regularly ask her for advice because she has kept promises to them.",
  ],
];
export const mapping = [
  [
    "Who can spot an audio problem before the move?",
    1,
    "Expertise",
    "Devi has relevant first-hand evidence. Ask to see the audio tests.",
  ],
  [
    "Who can get both clubs into the same discussion?",
    2,
    "Connection",
    "Max can bridge a gap in communication. Let each group speak for itself.",
  ],
  [
    "Who has the final say over this room change?",
    0,
    "Formal authority",
    "Rae has a defined decision right. That does not confer special knowledge about acoustics.",
  ],
  [
    "Who might new members trust with a concern?",
    3,
    "Trust",
    "Tess’s record gives people a reason to speak. Ask first and keep a separate private channel open.",
  ],
];
export function agreement(choir, first, setup) {
  const theater = 60 - choir;
  const needs = [
    [choir >= 25, "Choir gets at least 25 minutes of practice."],
    [theater >= 30, "Theater gets at least 30 minutes of practice."],
    [
      first === "Choir" && choir <= 30,
      "Choir finishes before the pianist leaves.",
    ],
    [
      setup === "Separate teams",
      "Both groups agree who handles the equipment.",
    ],
  ];
  return { needs, theater, success: needs.every(([met]) => met) };
}
export const calibration = [
  [
    "A panel chose the speaker who sounded most confident. What did the result actually measure?",
    ["Who the panel preferred", "Who could lead the best project"],
    "The vote measures an impression. Follow-up outcomes would tell us more about effectiveness.",
  ],
  [
    "Mira’s forecast is 70% likely to be right. It turns out wrong. What follows?",
    [
      "We need more forecasts to judge calibration.",
      "The estimate should have been below 50%.",
    ],
    "Even well-calibrated 70% predictions fail around three times in ten over many comparable trials.",
  ],
  [
    "A club’s approval rose from 60% to 72%. The initial and final surveys each had 100 responses. How big was the increase relative to the starting rate?",
    ["20%", "12%"],
    "12 percentage points divided by the starting 60 gives a 20% relative increase.",
  ],
  [
    "A team had 8 wins in 10 games. A new captain then led 6 wins in 7 games. What can you say?",
    [
      "The later win rate was higher.",
      "Changing captains improved performance.",
    ],
    "The second proportion is larger. The opponents, sample size and other changes complicate a causal claim.",
  ],
  [
    "A speaker expects 15 of 20 members to support her. Only supporters volunteered for the poll. What would reduce selection bias?",
    [
      "Invite a random sample of all members.",
      "Collect more responses from the same volunteers.",
    ],
    "A broader sampling frame gives people who disagree a chance to be heard.",
  ],
  [
    "A teammate says a plan has a 1 in 5 failure risk each day. If risks are independent, what’s the chance of at least one failure over two days?",
    ["36%", "40%"],
    "The chance both days succeed is 0.8 × 0.8 = 0.64. The remaining 0.36 includes any failure.",
  ],
];
export function compare(results) {
  if (!results.length) return null;
  const accuracy = Math.round(
    (results.filter((r) => r.ok).length * 100) / results.length,
  );
  const certainty = Math.round(
    results.reduce((sum, r) => sum + r.confidence, 0) / results.length,
  );
  return { accuracy, certainty, gap: certainty - accuracy };
}
export const crisis = [
  [
    "File history",
    "The file named FINAL was exported at 14:42. The editor changed the cut at 14:50. A filename cannot verify the version.",
  ],
  [
    "Viewer count",
    "160 people are waiting. The number adds urgency but tells you nothing about the footage.",
  ],
  [
    "Consent record",
    "One student withdrew permission this morning. The editor confirms that the later cut removes their interview.",
  ],
  [
    "Team chat",
    "Four people have typed “go.” They all watched the same early cut.",
  ],
];
export const workshop = [
  {
    name: "Study group",
    situation:
      "Invite classmates to try one shared revision session. Some worry it will mean more homework.",
    lines: [
      "On Tuesday three of us got stuck on the same proof.",
      "I know nobody wants another assignment.",
      "We could spend ten minutes sharing one sticking point during lunch.",
      "Would you try it once on Friday and tell us what to change?",
    ],
  },
  {
    name: "New voices",
    situation:
      "Give a one-minute pitch to make club meetings easier to join. Some members worry meetings already run late.",
    lines: [
      "Two newcomers brought sketches last week and went home without showing them.",
      "We all want to leave on time.",
      "Let’s use the first five minutes for optional written ideas and finish at the usual time.",
      "Could we try it next week and ask newcomers how it felt?",
    ],
  },
];
export const story = [
  {
    prompt:
      "You lead a school showcase. Sam has flagged a problem with the event schedule. How do you start the meeting?",
    choices: [
      [
        "Ask for a show of hands on the schedule right away.",
        "You get a majority quickly. Sam follows the vote and you don’t hear the conflict.",
      ],
      [
        "Invite everyone to write down one conflict before voting.",
        "A volunteer notes that the last bus leaves before cleanup ends. Sam offers an earlier time.",
      ],
      [
        "Ask the two most experienced organizers to settle it together.",
        "They know the venue well. Neither takes the bus, so the timing issue stays hidden.",
      ],
    ],
  },
  {
    prompt: "You need someone to lead cleanup. What arrangement do you offer?",
    choices: [
      [
        "Ask for a volunteer and agree on a finish time and backup.",
        "Jo agrees to coordinate. Lee confirms they can cover if the team runs late.",
      ],
      [
        "Put your most reliable friend in charge and announce the plan.",
        "People know who to ask. Your friend has an exam and never agreed to stay.",
      ],
      [
        "Leave the job open so everyone can help when free.",
        "Several people assume someone else will bring the supplies.",
      ],
    ],
  },
  {
    prompt:
      "A volunteer points out that you took credit for their idea in the meeting notes. How do you respond?",
    choices: [
      [
        "Explain privately that you were short on time.",
        "They understand the deadline, but the public record still omits their work.",
      ],
      [
        "Thank everyone as a group in the next announcement.",
        "The team gets praise. The specific mistake remains.",
      ],
      [
        "Check their preferred wording and correct the same notes.",
        "The volunteer agrees on the correction and can see it in the shared record.",
      ],
    ],
  },
];
export function followup(answers) {
  return [
    answers[0] === 1
      ? "The revised schedule lets the bus riders stay."
      : "Two volunteers have to leave early to catch the bus.",
    answers[1] === 0
      ? "Jo and Lee handle the remaining cleanup."
      : answers[0] === 1
        ? "Enough people stay, but no one has the supply list."
        : "With two fewer people and no backup, cleanup runs late.",
    answers[2] === 2
      ? "The corrected notes make the new organizing roles easier to assign."
      : "The original contributor asks for a correction before the next event.",
  ];
}
