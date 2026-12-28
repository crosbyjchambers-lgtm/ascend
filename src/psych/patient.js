// These are imagined perspectives. A person can confirm, reject or complicate them.
const hotline = "https://www.thehotline.org/";
const policy = "https://www.gov.uk/government/publications/";
const staying = {
  name: "National Domestic Violence Hotline · Why people stay",
  url: hotline + "support-others/why-people-stay-in-an-abusive-relationship/",
  note: "Accounts of practical barriers, love, fear and uncertainty. These possibilities cannot explain a particular person’s decision by themselves.",
};
const trauma = {
  name: "National Child Traumatic Stress Network · Effects of complex trauma",
  url: "https://www.nctsn.org/what-is-child-trauma/trauma-types/complex-trauma/effects",
  note: "Possible reactions in children and adolescents exposed to repeated trauma. Many other experiences can produce similar behavior.",
};
const guidance = {
  name: "NICE · Domestic violence and abuse, PH50",
  url: "https://www.nice.org.uk/guidance/ph50/chapter/recommendations",
  note: "UK guidance on private conversations, professional interpreters and specialist support. Local procedures vary.",
};
const framework = {
  name: "Home Office · Controlling or coercive behaviour guidance",
  url:
    policy +
    "controlling-or-coercive-behaviour-statutory-guidance-framework/controlling-or-coercive-behaviour-statutory-guidance-framework-accessible",
  note: "Examples of patterns, monitoring and economic restriction. Its legal definitions apply to England and Wales.",
};
export default [
  {
    title: "When self-protection is hard to see",
    aim: "Explore why a response that looks confusing from the outside can make sense from a patient’s position.",
    sources: [
      staying,
      trauma,
      guidance,
      {
        name: "National Domestic Violence Hotline · Self-defense and power",
        url: hotline + "resources/the-myth-of-mutual-abuse/",
        note: "A survivor advocacy perspective on why counting acts can obscure differences in fear, context and power.",
      },
    ],
    lessons: [
      {
        title: "Why someone might stay",
        refs: [0, 2],
        body: "Imagine that the person who frightens you also cares for your dog, knows your medical routine and holds the lease. A decision about leaving changes all three at once. People may also love the person who harmed them, fear retaliation, hope for change or have nowhere accessible to go. These reasons can coexist.\n\nAsk how the options look from the person’s position. A seemingly simple exit may carry immediate risks that a distant observer cannot see. The patient can want greater safety without being ready to make a particular decision. A trained team can help explore options without making support conditional on leaving.",
        practice:
          "Name one practical loss and one emotional loss that a fictional person might anticipate. What support could still matter if the person stays?",
        quiz: [
          "What can you infer when a person declines an offer to leave?",
          "That the offer did not fit what they were ready or able to do then",
          "That they now consider their situation safe",
          "That they no longer want any outside help",
          "One decision concerns a particular option at a moment in time. The person may want other support.",
        ],
        cards: [
          [
            "Why might leaving be perceived as dangerous?",
            "There can be risks of retaliation, loss of housing, isolation or dependence on inaccessible alternatives.",
          ],
          [
            "What can coexist with caring for someone?",
            "Fear of them, anger about harm, uncertainty and a desire for safety.",
          ],
        ],
        scenario: {
          title: "A room without a ramp",
          scene:
            "A patient declines an emergency accommodation offer. A trainee calls this resistance. Later the patient asks whether there is step-free access. What should the team examine first?",
          options: [
            [
              "Whether the proposed option is physically usable and feels safe.",
              "An access need may change what the offer really means.",
            ],
            [
              "Whether repeating the advantages would increase motivation.",
              "Information alone cannot remove a physical barrier.",
            ],
            [
              "Whether to close the request because help was declined.",
              "A refusal of this offer leaves other preferences open.",
            ],
          ],
          lenses: [
            "I wanted somewhere safe. When I heard “upstairs,” I pictured needing help from a stranger every time I left the room.",
            "A well-meaning helper may count available beds without checking access. A person at home might also control transport. Neither possibility is established.",
            "Shortage of accessible accommodation can make a nominal choice impractical. Time pressure can turn a service limitation into a label about the patient.",
            "Which option meets the patient’s access and safety needs? Ask the supervisor to check accessible alternatives with the patient’s permission.",
          ],
          debrief:
            "Avoid promising a safe placement before checking it. “What would you need for a place to work for you?” is a good start. Raise immediate safety concerns promptly.",
        },
      },
      {
        title: "Agreement as protection",
        refs: [1, 2],
        body: "Some young people learn that agreeing quickly ends a tense interaction. The immediate relief can make the same response more likely next time. Others agree because a proposal sounds sensible, they are tired, or a question was hard to understand. A quick yes has no single psychological meaning.\n\nA helpful test is to change the conditions for choosing. Give real time, make room for uncertainty and explain which choices are available. If there are safety duties or limits to confidentiality, explain them honestly. Never promise a young person a level of control that the service cannot provide.",
        practice:
          "Turn “You’re fine with this, right?” into an invitation to disagree or ask for more time.",
        quiz: [
          "Why might repeated agreement persist in a stressful setting?",
          "It may have brought immediate relief in the past",
          "It establishes that the person has no preferences",
          "It confirms a particular history of trauma",
          "Relief is one possible learning mechanism. You cannot reconstruct someone’s history from agreement.",
        ],
        cards: [
          [
            "What is one reason a quick yes may need clarification?",
            "It may reflect a wish to reduce tension or uncertainty.",
          ],
          [
            "What helps make a choice meaningful?",
            "Explain options, give time, clarify limits and welcome disagreement.",
          ],
        ],
        scenario: {
          title: "Every answer is yes",
          scene:
            "A young person agrees both to having a student present and, seconds later, to seeing the clinician alone. Which interpretation should guide the supervisor?",
          options: [
            [
              "The question format may have made it hard to express a preference.",
              "Conflicting yeses invite a clearer and safer choice.",
            ],
            [
              "The first answer should automatically take precedence.",
              "An initial answer is not permanent consent.",
            ],
            [
              "The change demonstrates a history of coercion.",
              "Several explanations remain possible.",
            ],
          ],
          lenses: [
            "I thought both questions meant I should agree. I did not know I could ask the student to wait outside.",
            "The student may have heard a clear invitation. The clinician may be so accustomed to observers that the decision feels routine.",
            "Two adults waiting for an immediate answer can make a young person feel responsible for their feelings.",
            "Could the student step out so the supervisor can explain the options privately and ask which the person would prefer?",
          ],
          debrief:
            "Make declining observation genuinely possible. Use the relevant rules for young people’s consent and safeguarding. Respect a change of mind.",
        },
      },
      {
        title: "Alarm, silence and uncertainty",
        refs: [1],
        body: "A sudden movement or raised voice may attract attention away from a conversation. A young person who has learned to watch for danger may spend effort tracking the room instead of following the next question. Silence can also mean concentration, sensory overload, fatigue, uncertainty about language or a wish for privacy.\n\nDo not diagnose a trauma response from appearance. Notice the point at which participation changed. A small adjustment, such as reducing noise or offering a pause, can help across multiple explanations. New medical concerns or sudden changes in responsiveness need immediate attention from qualified staff.",
        practice:
          "List three reasons someone might go quiet after a door opens. Find one respectful response that fits all three.",
        quiz: [
          "What is a useful first observation in understanding a change in engagement?",
          "When the change occurred and what was happening around it",
          "Which diagnosis best fits the length of the pause",
          "Whether the person made continuous eye contact",
          "Timing helps generate several explanations while leaving the cause open.",
        ],
        cards: [
          [
            "What can heightened alertness compete with?",
            "Attention to questions, memory for information and ease of participation.",
          ],
          [
            "Does going quiet after a loud noise prove past trauma?",
            "No. A range of ordinary, sensory and clinical explanations are possible.",
          ],
        ],
        scenario: {
          title: "The corridor noise",
          scene:
            "During a routine supervised interview a young person stops mid-sentence when shouting starts outside. They remain alert and ask whether the door locks. What is a helpful response?",
          options: [
            [
              "Check that the space is safe with staff and offer a pause or quieter room.",
              "This responds to the immediate environment without assuming a history.",
            ],
            [
              "Ask for the earliest frightening memory the noise brings up.",
              "This invites sensitive disclosure without establishing need, safety or permission.",
            ],
            [
              "Continue with the checklist so the appointment stays predictable.",
              "Structure can help, but the direct question about safety deserves attention.",
            ],
          ],
          lenses: [
            "I could still hear the question, but I was trying to work out whether the shouting was coming closer.",
            "The interviewer may be used to corridor noise and assume the room feels as safe to everyone as it does to them.",
            "A busy building can turn a private conversation into a distracting or frightening one. Room choice and staff availability affect the options.",
            "What can staff confirm about safety right now? Answer honestly, offer realistic alternatives and check whether the young person wants to continue.",
          ],
          debrief:
            "Address the concrete concern first. An adjustment that helps does not establish the cause of the reaction.",
        },
      },
      {
        title: "Context behind an angry response",
        refs: [2, 3],
        body: "If two people both raised their voices, counting who shouted more misses what each was trying to do, whether someone could leave and what consequences followed. A response to intimidation can look different when you see the preceding events. Harm from anyone still deserves attention.\n\nAvoid two shortcuts. An angry account does not settle who has power, and an apparently calm account does not establish safety. Trained staff assess context, sequence, repeated behavior, fear and current danger. A student’s task is to describe what is known and bring concerns to supervision.",
        practice:
          "For a fictional argument, separate the action, its possible function, its effect and which details remain uncertain.",
        quiz: [
          "Why can equal counts of shouting be misleading?",
          "Counts omit what came before and who had freedom to disengage",
          "The person who shouts last always holds less power",
          "Only the first action in a sequence matters",
          "A count cannot determine the function, impact or constraints around each act.",
        ],
        cards: [
          [
            "What can distinguish two outwardly similar acts?",
            "Their sequence, purpose, impact, associated fear and freedom to leave.",
          ],
          [
            "Does understanding a harmful response erase the need to address it?",
            "No. Explore context and attend to safety and accountability.",
          ],
        ],
        scenario: {
          title: "The loudest person",
          scene:
            "A handover says a patient raised their voice after someone blocked a doorway. Another person stayed calm. The team does not yet know whether the patient could leave. What belongs in the discussion?",
          options: [
            [
              "Describe the sequence and ask staff to assess immediate safety and freedom to leave.",
              "This includes the reported constraint without assuming its purpose.",
            ],
            [
              "Use vocal volume to identify who created the danger.",
              "A person may raise their voice to seek help.",
            ],
            [
              "Presume the doorway was blocked intentionally and close the assessment.",
              "That interpretation still needs checking and may miss other concerns.",
            ],
          ],
          lenses: [
            "I thought the way out was closed. I raised my voice because I wanted someone outside the room to hear me.",
            "The person near the door may have been unaware of their position, or may have restricted movement. Calm speech cannot distinguish these possibilities.",
            "Room layout, lack of space and bystander assumptions can determine how a person experiences and reports an incident.",
            "Is anyone still unable to leave or in danger? Ask responsible staff for immediate support, then clarify each account separately and safely.",
          ],
          debrief:
            "Take a possible restriction of movement seriously. Avoid a joint confrontation or an unsupervised attempt to investigate.",
        },
      },
    ],
  },
  {
    title: "Less visible forms of control",
    aim: "Spot barriers that a checklist can miss, including loss of access, pressure through others and shifts in blame.",
    sources: [
      framework,
      guidance,
      {
        name: "Jennifer Freyd · DARVO research and limitations",
        url: "https://www.jjfreyd.com/darvo",
        note: "Researcher overview of denial, attacks on credibility and reversal of roles. Recognizing this sequence does not settle an allegation.",
      },
      {
        name: "National Domestic Violence Hotline · Abuse in disability communities",
        url: hotline + "resources/abuse-in-disability-communities/",
        note: "Examples of disability-specific access barriers and abuse in relationships.",
      },
    ],
    lessons: [
      {
        title: "When the focus of a complaint flips",
        refs: [2],
        body: "Jennifer Freyd coined DARVO for a pattern of denying an allegation, attacking the person who raised it and reversing the roles of victim and offender. A discussion about one event can shift into a judgment of the person who spoke up. An observer may lose track of the original concern.\n\nThe term describes a possible response pattern. A denial, a counterclaim or a report of distress can also be genuine. The practical skill is to preserve the details of each concern, assess safety and use fair processes for both. Never use the acronym as a test of guilt.",
        practice:
          "In a fictional complaint and countercomplaint, list which evidence would be relevant to each separately.",
        quiz: [
          "What does recognizing a possible DARVO sequence justify?",
          "Checking whether a shift of attention obscured the original issue",
          "Concluding the first allegation must be true",
          "Rejecting any later concern without review",
          "The pattern prompts scrutiny of how information is being handled. It does not establish guilt.",
        ],
        cards: [
          [
            "What does DARVO stand for?",
            "Deny, attack, and reverse victim and offender.",
          ],
          [
            "How should a counterclaim affect an initial concern?",
            "Assess each fairly. Neither automatically cancels or proves the other.",
          ],
        ],
        scenario: {
          title: "Two complaints, one meeting",
          scene:
            "A service user reports that a private note was shared. A staff member disputes this, calls the person vindictive and raises a concern about threatening language. The meeting turns entirely to the person’s character. What is missing?",
          options: [
            [
              "Separate consideration of the privacy issue and the reported threat.",
              "Both concerns warrant fair attention and any immediate risk requires prompt action.",
            ],
            [
              "A vote on which person is more likeable.",
              "Personal popularity provides little evidence about either event.",
            ],
            [
              "An immediate finding that the counterclaim is false.",
              "A possible role reversal cannot establish whether a threat occurred.",
            ],
          ],
          lenses: [
            "I came to find out who read my note. Now I am worried no one remembers why I came.",
            "A staff member could be frightened, defensive, mistaken or trying to deflect attention. Several explanations could coexist.",
            "A team may instinctively protect a familiar colleague. A separate review process can reduce pressure to choose sides.",
            "Are both reports recorded in the appropriate service process and are any urgent risks addressed? Ask a supervisor about independent review.",
          ],
          debrief:
            "Keep the question of access to the note visible. Look for evidence about each event and avoid diagnosing the people involved.",
        },
      },
      {
        title: "When a helper controls access",
        refs: [0, 1, 3],
        body: "A person may freely rely on someone for communication, mobility or personal assistance. If access to that support depends on complying with unrelated demands, dependence can become a source of leverage. This can be overlooked when a service treats the helper as the only person able to communicate.\n\nAsk how the person prefers to communicate and whether they have the support they need. Avoid treating disability as evidence of incapacity. When essential assistance is unavailable, involve the responsible team promptly. Any substitute must be accessible and safe for the individual.",
        practice:
          "Describe a private conversation that could work for someone who uses a communication device. Include time for the person to compose an answer.",
        quiz: [
          "What is an important question about a communication aid?",
          "Can the person access and use it when they choose?",
          "Does a family member know how to use it?",
          "Does the device look expensive?",
          "Practical and independent access can matter even when a device is technically available.",
        ],
        cards: [
          [
            "Can a need for assistance establish lack of decision-making capacity?",
            "No. Address access and communication needs and seek qualified assessment where indicated.",
          ],
          [
            "What makes essential assistance a potential source of leverage?",
            "A person may face loss of help or access when they disagree.",
          ],
        ],
        scenario: {
          title: "The tablet at reception",
          scene:
            "A patient communicates with a tablet. A companion says there is no time to use it and offers to answer. What should the supervising team prioritize?",
          options: [
            [
              "Offer time and accessible communication directly with the patient.",
              "This preserves the person’s participation and allows them to choose assistance.",
            ],
            [
              "Treat the companion as the decision maker for today.",
              "A communication need alone does not establish authority to decide for someone.",
            ],
            [
              "Assume that the companion intends to silence the patient.",
              "Time pressure or a misunderstanding could also explain the offer.",
            ],
          ],
          lenses: [
            "It takes me a minute to put a sentence together. I have a question I want to ask myself.",
            "The companion may be trying to protect the appointment slot. Repeatedly denying access to the device would need closer attention.",
            "A short appointment can reward the fastest speaker. Accessible scheduling can change who gets heard.",
            "What arrangements let this patient answer in their preferred way? Check with the patient, support access and escalate any immediate loss of essential assistance.",
          ],
          debrief:
            "Offer practical adjustments before inferring ability or intention. Let the patient choose what role, if any, the companion should have.",
        },
      },
      {
        title: "Pressure after separation",
        refs: [0, 1],
        body: "Separation changes routines and access. Some controlling behavior can persist or change form afterward. A person may experience repeated unwanted contact through shared arrangements or third parties. A message that looks harmless in isolation may feel different when the recipient expects consequences for declining.\n\nSome continued contact is ordinary and welcome. Explore whether contact is wanted, how often it occurs and what follows a boundary. Avoid telling someone that separation has solved the risk, or assuming any contact proves danger. Let the trained team consider safety in the current circumstances.",
        practice:
          "Identify one question about contact that does not require the person to explain or defend their decision to separate.",
        quiz: [
          "Which detail is most useful when reviewing contact after separation?",
          "Whether contact is wanted and boundaries are respected",
          "Whether the sender uses polite wording",
          "Whether the former couple now lives apart",
          "The person’s experience and the pattern across interactions matter.",
        ],
        cards: [
          [
            "Does separation alone establish safety?",
            "No. Risks and contact arrangements can change and need fresh consideration.",
          ],
          [
            "Why ask about contact through other people?",
            "A pattern may continue across channels even if direct contact has stopped.",
          ],
        ],
        scenario: {
          title: "Messages passed along",
          scene:
            "A patient says several friends pass along unwanted messages from a former partner. The messages sound polite. The patient has stopped attending a weekly gathering. What should the team explore?",
          options: [
            [
              "How the messages affect daily life and whether the patient feels safe.",
              "The loss of valued contact is relevant even if the wording seems friendly.",
            ],
            [
              "Whether the messages sound polite enough to ignore.",
              "Tone alone gives little information about the pattern.",
            ],
            [
              "Whether the team should arrange a reunion to clear things up.",
              "Unrequested contact may create additional risk.",
            ],
          ],
          lenses: [
            "Each friend thinks they are passing along one message. I am receiving all of them and I cannot relax at the gathering anymore.",
            "Friends may genuinely want to help or feel caught between people. They might not see the cumulative effect.",
            "A shared community can provide support while also making privacy difficult after separation.",
            "What contact, if any, is wanted now? Ask privately, clarify immediate safety and seek specialist guidance with the supervisor as appropriate.",
          ],
          debrief:
            "Look at the combined effect and follow the person’s preferences about safe support. Avoid contacting others on the person’s behalf without appropriate authority.",
        },
      },
      {
        title: "Documents, status and belonging",
        refs: [0, 1],
        body: "A person who cannot reach identity documents or understand service eligibility may depend heavily on someone else’s account of what is possible. Language barriers, migration-related concerns or fear of losing community can narrow perceived options. Those circumstances never make a culture or identity a cause of abuse.\n\nCheck who has access to information, whether important documents are available and what the person believes would happen if they sought help. Work within role boundaries. Qualified advisers can clarify local entitlements, and professional interpreters can support a private conversation.",
        practice:
          "Separate a legal question from a communication need. Who is qualified to help with each?",
        quiz: [
          "A person is unsure whether they can obtain help. What reduces uncertainty responsibly?",
          "Accessible independent information from a qualified source",
          "Reassurance about legal rights without checking the jurisdiction",
          "A guess based on the person’s first language",
          "Eligibility depends on circumstances and local rules. Accurate advice protects choice.",
        ],
        cards: [
          [
            "What can create an information imbalance around services?",
            "Dependence on someone else for documents, language access or information about eligibility.",
          ],
          [
            "How should a learner respond to an unfamiliar legal question?",
            "Acknowledge limits and ask a supervisor to help find an appropriate qualified adviser.",
          ],
        ],
        scenario: {
          title: "The documents are elsewhere",
          scene:
            "A patient says someone else holds their documents and has told them care is unavailable. They are unsure what the letters say. What would help clarify the situation?",
          options: [
            [
              "Offer independent language support and check advice routes with a supervisor.",
              "This addresses access without guessing what the letters mean.",
            ],
            [
              "Guarantee a particular legal outcome to reduce fear.",
              "False certainty can expose the person to further harm.",
            ],
            [
              "Ask the person holding the documents to interpret the letters privately.",
              "That would preserve the same dependency and may be unsafe.",
            ],
          ],
          lenses: [
            "If I ask the wrong person, I am afraid I might lose support. I need to understand my options before anyone makes calls.",
            "The person holding the documents may be helping with paperwork, may be misinformed or may be restricting access. Ask about choice and consequences.",
            "Complex letters and inaccessible information can reinforce dependency even without anyone intending harm.",
            "Is a safe interpreter available, and which qualified service can explain the rules? Discuss confidentiality and local limits before sharing details.",
          ],
          debrief:
            "Acknowledge the fear. Agree on a safe route for independent advice and involve the appropriate team if access to essentials or immediate safety is at risk.",
        },
      },
    ],
  },
];
const standards = {
  name: "Home Office · Standards for domestic abuse perpetrator interventions",
  url:
    policy +
    "standards-for-domestic-abuse-perpetrator-interventions/standards-for-domestic-abuse-perpetrator-interventions-accessible",
  note: "UK standards for specialist services. They prioritize safety and accountability, including when someone enrolls or completes a program.",
};
const specialist = {
  name: "Respect · Help to change your behaviour",
  url: "https://www.respectphoneline.org.uk/help-for-perpetrators/",
  note: "An example of a specialist service that helps people take responsibility for harmful behavior.",
};
const change = {
  name: "National Domestic Violence Hotline · Is change possible?",
  url: hotline + "resources/is-change-possible-in-an-abuser/",
  note: "An advocacy perspective on sustained behavioral change. Individual outcomes cannot be predicted from this resource.",
};
const actions = {
  name: "National Domestic Violence Hotline · Am I hurting my partner?",
  url: hotline + "support-others/help-for-abusive-behaviors/",
  note: "Questions about harmful behavior and responsibility, intended for reflection rather than diagnosis.",
};
export const accountability = {
  title: "When a patient reports causing harm",
  aim: "Take a person’s distress seriously while keeping responsibility and other people’s safety in view.",
  sources: [standards, specialist, change, actions],
  lessons: [
    {
      title: "A reason and a responsibility",
      refs: [0, 1, 3],
      body: "A patient describes panic when their partner goes out and admits repeatedly stopping them from leaving. They may experience immediate relief when plans are canceled. The partner may experience fear and loss of freedom. The effect of one person’s behavior on the other can be different from what the first person intended.\n\nKeep the sequence visible. What did the patient feel? What did they choose to do? What changed for the other person? Understanding fear does not make the partner responsible for preventing it. A trained supervisor should address current risk and involve specialist services.",
      practice:
        "Name the emotion, the action and the impact separately. Which part of the account is still missing?",
      quiz: [
        "What should a formulation include if fear comes before controlling behavior?",
        "Both the fear and the person’s responsibility for what they do",
        "A requirement that the partner remove every trigger",
        "A prediction that reducing anxiety will guarantee safety",
        "A feeling can help explain an action without excusing it or predicting a cure.",
      ],
      cards: [
        [
          "Why can relief be relevant when studying a repeated behavior?",
          "Short-term relief can make repetition more likely even when the behavior harms someone.",
        ],
        [
          "Whose safety matters if the person seeking help reports causing harm?",
          "The affected person, children or others at risk, and the patient. Use qualified supervision and specialist pathways.",
        ],
      ],
      scenario: {
        title: "“I just panic”",
        scene:
          "A patient says, “I panic when they go out, so I stand in the doorway until they cancel.” You are observing with a qualified clinician. Which response best holds both concerns?",
        options: [
          [
            "“The panic sounds intense. Blocking the exit restricts their freedom. Is anyone in danger now?”",
            "This acknowledges distress, names the action and brings immediate safety into view.",
          ],
          [
            "“Could they stay home until the panic settles?”",
            "This places the cost of managing panic on the other person’s freedom.",
          ],
          [
            "“Let’s focus on panic today and revisit the doorway another time.”",
            "Delaying the safety issue risks overlooking current danger.",
          ],
        ],
        lenses: [
          "I feel a rush of fear when I see them getting ready. When the plans are canceled I can breathe again. I have barely thought about what that costs them.",
          "The partner may fear being trapped or may already avoid plans to prevent an incident. Their experience cannot be inferred entirely from this patient’s account.",
          "A clinic organized around one patient’s symptoms may overlook harm outside the room. Safe referral pathways need to account for people who are absent.",
          "Is anyone being prevented from leaving now? The clinician should address immediate risk, clarify limits of confidentiality and use the appropriate specialist and safeguarding pathways.",
        ],
        debrief:
          "The student should involve the qualified lead immediately. Any imminent danger needs an urgent response under local procedures. Avoid an unsupervised confrontation or making a partner responsible for safety.",
      },
    },
    {
      title: "Minimizing harm and protecting identity",
      refs: [0, 2, 3],
      body: "A person can see themselves as caring and still act in ways that frighten someone. When those ideas clash, they might focus on a good intention, compare themselves with a worse example or call an incident exceptional. Shame is one possible explanation for withdrawing from the conversation. A wish to avoid consequences is another.\n\nA useful question is whether the person can describe their own actions without blaming someone else. Specificity makes it easier to identify what needs to stop. A kind, firm response can invite accountability without requiring a global judgment about the person.",
      practice:
        "Translate “I was only looking out for them” into a question about what happened when help was declined.",
      quiz: [
        "What best tests whether a person is taking responsibility?",
        "Ask what they did, its impact and what they will change",
        "Ask whether they consider themselves a good person",
        "Ask whether someone else has done something worse",
        "Responsibility is easier to examine through actions, impact and willingness to change.",
      ],
      cards: [
        [
          "How can a focus on intention hide impact?",
          "A person may describe a protective goal while leaving out restrictions or fear experienced by someone else.",
        ],
        [
          "Does a defensive response prove a motive?",
          "No. Shame, fear, misunderstanding or avoiding accountability are possible. Check behavior and consequences.",
        ],
      ],
      scenario: {
        title: "A protective explanation",
        scene:
          "A patient says, “I decide who visits because I care.” Their partner has said they miss seeing friends. Which question would most clarify the patient’s use of power?",
        options: [
          [
            "“What do you do when your partner chooses a visit you disagree with?”",
            "This asks about the patient’s actions at the point of disagreement.",
          ],
          [
            "“How would you rate yourself as a caring partner?”",
            "A broad self-rating may leave the key behavior unexamined.",
          ],
          [
            "“Which visitors do you think your partner should avoid?”",
            "This can accept the patient’s authority to decide for another person.",
          ],
        ],
        lenses: [
          "I think I am preventing trouble. Hearing that my partner feels isolated makes me want to defend everything I have done.",
          "The partner may value support while wanting control over their own friendships. Their preferences require a safe, independent opportunity to be heard.",
          "Friends or family may praise a protective role without seeing whether decisions are shared or imposed.",
          "What happens after disagreement? Invite a concrete account, discuss impact, and have a supervisor consider any safety or referral needs.",
        ],
        debrief:
          "Look for the person’s ability to tolerate a different choice. A good intention alone does not make restrictions safe.",
      },
    },
    {
      title: "Apology, repair and entitlement",
      refs: [0, 2],
      body: "An apology may be sincere and still leave a harmful pattern unchanged. A person might expect forgiveness, reassurance or renewed contact in return for expressing regret. Someone who has been harmed is free to decline contact and to set boundaries.\n\nDistinguish the patient’s wish to feel forgiven from actions that reduce harm. A meaningful change might include respecting a request for distance, accepting consequences and seeking specialist help. A helper should avoid carrying personal messages or arranging contact that could put someone under pressure.",
      practice:
        "Identify a possible action that shows responsibility while requiring nothing from the person who was harmed.",
      quiz: [
        "Which action best respects a request for no contact?",
        "Accept the boundary and seek independent specialist support",
        "Ask a helper to pass along a personal apology",
        "Ask friends to obtain an answer about forgiveness",
        "An apology does not create a right to renewed contact.",
      ],
      cards: [
        [
          "What is the difference between remorse and repair?",
          "Remorse is a feeling. Repair involves sustained accountable action and respect for the other person’s choices.",
        ],
        [
          "Can the person affected decline an apology?",
          "Yes. They have no duty to provide contact, reassurance or forgiveness.",
        ],
      ],
      scenario: {
        title: "A letter for the clinician",
        scene:
          "A patient asks a clinician to deliver a personal apology to an ex-partner who requested no contact. What is the soundest approach?",
        options: [
          [
            "Decline to act as messenger and discuss accountability that respects the boundary.",
            "This preserves professional boundaries while offering a path toward responsibility.",
          ],
          [
            "Send the letter without mentioning it came through the clinic.",
            "The contact itself may be unwanted and unsafe.",
          ],
          [
            "Ask the ex-partner to give the patient one chance to explain.",
            "This shifts pressure onto the person who has already set a limit.",
          ],
        ],
        lenses: [
          "I feel ashamed and want reassurance that I am still a good person. I keep confusing that wish with what the other person might need.",
          "The recipient may need distance. An apology delivered by a professional could feel like pressure to respond or reopen contact.",
          "The authority attached to a clinic can amplify even a message the sender thinks is gentle.",
          "Is the team being drawn into unwanted contact? Discuss boundaries, safety duties and appropriate independent support with a supervisor.",
        ],
        debrief:
          "Respect the boundary and keep clinical duties separate from personal requests. A patient can work on accountability without receiving a response from anyone else.",
      },
    },
    {
      title: "What would count as change?",
      refs: [0, 1, 2],
      body: "Attendance, insight and a convincing account of progress can be encouraging. They measure different things from sustained safety. A patient may learn a new vocabulary before changing what happens during disagreement. Conversely, a person may speak awkwardly yet take specific steps to stop harm.\n\nSpecialist interventions prioritize safety and accountability. Consider behavior over time, responses to limits and whether the affected person has more freedom. Trained services must handle information about other people safely. Never make someone who experienced harm responsible for monitoring the patient or certifying improvement.",
      practice:
        "Give one measure of attendance, one measure of changed behavior and one remaining uncertainty after a program ends.",
      quiz: [
        "What does a completion certificate establish by itself?",
        "The person met the program’s completion requirements",
        "All risks to other people have ended",
        "The person affected should now resume contact",
        "Completion is a process measure and does not establish safety.",
      ],
      cards: [
        [
          "What is a process measure in a behavior-change program?",
          "An indicator of participation, such as attendance. It does not directly establish a safety outcome.",
        ],
        [
          "Why keep supervision after apparent progress?",
          "Risk and circumstances can change. Review specific behavior and safety through appropriate professional processes.",
        ],
      ],
      scenario: {
        title: "The graduation certificate",
        scene:
          "A learner says a completed behavior-change course proves the patient’s family is now safe. How should you evaluate that inference?",
        options: [
          [
            "Recognize participation and ask how ongoing safety and behavior are evaluated.",
            "It distinguishes attendance from outcomes and invites a supervised review.",
          ],
          [
            "Treat graduation as enough evidence to close every concern.",
            "Risk may persist after formal completion.",
          ],
          [
            "Require the family to contact the patient and test the change.",
            "This imposes risk and responsibility on people who may need distance.",
          ],
        ],
        lenses: [
          "I worked hard in the group. I want that to matter, and I am disappointed that finishing cannot tell me what my family will decide.",
          "Family members may acknowledge progress and still want continued distance. Their choices deserve respect regardless of the program result.",
          "Funding and reporting systems may reward completions more readily than long-term safety. Numbers alone can narrow what a team notices.",
          "What specific actions have changed over time? Ask the specialist team how it reviews safety without placing responsibility on affected people.",
        ],
        debrief:
          "No training method guarantees change. Keep support, evidence about behavior, safety assessment and decisions about contact distinct.",
      },
    },
  ],
};
