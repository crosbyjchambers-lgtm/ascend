const framework = {
  name: "Home Office · Controlling or coercive behaviour guidance",
  url: "https://www.gov.uk/government/publications/controlling-or-coercive-behaviour-statutory-guidance-framework/controlling-or-coercive-behaviour-statutory-guidance-framework-accessible",
  note: "Examples of patterns, monitoring and economic restriction. Its legal definitions apply to England and Wales.",
};
const guidance = {
  name: "NICE · Domestic violence and abuse, PH50",
  url: "https://www.nice.org.uk/guidance/ph50/chapter/recommendations",
  note: "UK guidance on private conversations, professional interpreters and specialist support. Local procedures vary.",
};
export default [
  {
    title: "Coercion and control",
    aim: "Distinguish chosen support from a pattern that shrinks someone’s choices.",
    sources: [
      framework,
      guidance,
      {
        name: "National Domestic Violence Hotline · Financial abuse",
        url: "https://www.thehotline.org/resources/financial-abuse/",
        note: "Practice examples of economic restriction in relationships. These examples do not establish intent in any one case.",
      },
      {
        name: "WHO · Abuse of older people",
        url: "https://www.who.int/news-room/fact-sheets/detail/abuse-of-older-people",
        note: "Defines harm in relationships of trust and discusses financial abuse, neglect and risk factors.",
      },
    ],
    lessons: [
      {
        title: "What happens when someone says no?",
        refs: [0, 1],
        body: "Two people share their plans every morning. In one relationship either person can opt out. In another, missing a check-in brings hours of accusations, and one person has stopped seeing friends to avoid the fallout. The outward routine looks similar. The cost of refusing it changes its meaning.\n\nCoercive control describes an ongoing pattern that restricts freedom. Consider who sets the rule, whether it can be renegotiated, and what the person has stopped doing. One event may still require urgent attention even before a wider pattern is clear.",
        practice:
          "Compare the two morning routines. Give one observation, one uncertainty and one question that leaves room for either account.",
        quiz: [
          "Which detail best distinguishes a mutually chosen routine from control?",
          "Whether changing the routine brings punishment",
          "Whether the routine happens every day",
          "Whether one partner suggested it first",
          "Consequences and freedom to withdraw reveal more about choice than frequency or authorship.",
        ],
        cards: [
          [
            "What is the cost-of-refusal question?",
            "What happens when the person declines, disagrees or changes their mind?",
          ],
          [
            "Can one serious incident warrant immediate support without evidence of a pattern?",
            "Yes. Assess urgent safety concerns separately from deciding how to describe a longer pattern.",
          ],
        ],
        scenario: {
          title: "A standing arrangement",
          lenses: [
            "I wanted to get here on my own today. If the bus runs late, I’ll have to explain where I was, and I’m already rehearsing that conversation.",
            "The partner might simply expect an update to plan dinner. If delays regularly bring threats or restrictions, the patient’s concern about the time would carry a different meaning.",
            "Infrequent buses and unpredictable clinic delays could make a patient dependent on a driver even when the patient wants more independence.",
            "Is the worry about missing a connection, someone’s reaction at home or something else? Check privately with your supervisor present and prioritize any immediate concern about getting home safely.",
          ],
          scene:
            "A patient says a partner usually drives them to visits. Today the patient came by bus and seems worried about going home late. During a private conversation with your supervisor present, what would be most useful to ask?",
          options: [
            [
              "“What usually happens if you change the travel plan?”",
              "This asks about consequences without deciding why the patient is worried.",
            ],
            [
              "“Has your partner always been this controlling?”",
              "This presumes the answer and can make it harder to describe another explanation.",
            ],
            [
              "“Would it be easier to take the bus every time?”",
              "A logistical solution may overlook what makes the change feel risky.",
            ],
          ],
          debrief:
            "Anxiety about being late could have many explanations. If the person describes threats, bring the concern to the supervisor promptly and ask what would help them feel safe today.",
        },
      },
      {
        title: "A shrinking social world",
        refs: [0, 1],
        body: "Social isolation can develop gradually. Someone may decline invitations because each visit is followed by conflict or because access to transport keeps disappearing. Over time the person has fewer opportunities to compare experiences, ask for practical help or consider another way forward.\n\nA small social circle is also a normal preference for some people. The useful comparison is between the contact a person wants and the contact they can safely maintain. Illness, cost, discrimination and caring responsibilities can all create gaps, sometimes alongside control.",
        practice:
          "Think of three reasons someone might stop going to a club. Which question could separate preference, practical barriers and pressure?",
        quiz: [
          "What gives the strongest reason to explore isolation?",
          "Wanted contact repeatedly leads to feared consequences",
          "The person prefers one close friend to large groups",
          "The person recently moved to a quieter neighborhood",
          "A gap between desired contact and safely available contact deserves exploration.",
        ],
        cards: [
          [
            "Why can restricted contact increase dependence?",
            "It can reduce access to practical help, other perspectives and alternative choices.",
          ],
          [
            "How do you distinguish solitude from unwanted isolation?",
            "Ask what contact the person wants, what is possible and what makes it difficult.",
          ],
        ],
        scenario: {
          title: "The empty seat at choir",
          lenses: [
            "I miss the music and the friends who used to save me a seat. Lately, skipping practice feels like the only way I get a quiet evening.",
            "A household member may be struggling with shared responsibilities on rehearsal nights. If objections follow every attempt to see friends, that suggests a wider concern about isolation.",
            "Choir can be a source of friendship, transport and practical advice. Losing those connections might make other problems harder to talk through.",
            "Do other outings lead to similar arguments? Ask privately with supervision, then check whether the patient wants help staying connected and what contact would feel safe.",
          ],
          scene:
            "A patient has missed choir for months. They say they miss singing but each rehearsal leads to an argument at home. In a private, supervised conversation, which response fits?",
          options: [
            [
              "“What do you miss most, and what happens after rehearsal?”",
              "This explores the value of the activity and the consequences of going.",
            ],
            [
              "“Would a different choir suit your schedule better?”",
              "The timing may be relevant, but the stated barrier is conflict afterward.",
            ],
            [
              "“I can ask your choir director to contact you.”",
              "Unexpected outreach could remove choice or create risk, even with good intentions.",
            ],
          ],
          debrief:
            "A loss of valued activity matters even before you know the cause. Check what kind of support, if any, the person wants and which ways of receiving it are safe.",
        },
      },
      {
        title: "Access to money and essentials",
        refs: [0, 2, 3],
        body: "Sharing a budget or asking for help with bills can make life easier. Economic abuse can involve restricted access to earnings, transport, food or other necessities. A name on a bank account tells you little about whether the person can use money when they need it.\n\nNotice how a resource barrier might appear in a care setting. Repeated missed appointments could reflect a lack of fare money. Before describing the person as unwilling to attend, ask about access in a setting where they can speak freely.",
        practice:
          "Rewrite “chooses to miss appointments” as a factual observation followed by two competing explanations.",
        quiz: [
          "Which information most directly tests practical access to money?",
          "Whether the person can obtain essentials when needed",
          "Whether the household has a written budget",
          "Whether a relative pays the monthly bills",
          "The ability to meet needs and exercise choice matters more than the arrangement on paper.",
        ],
        cards: [
          [
            "What is the difference between nominal and practical access?",
            "Nominal access exists on paper. Practical access means the person can actually use a resource safely.",
          ],
          [
            "Why might a missed visit be misleading?",
            "Cost, transport or another person’s control can block attendance despite a wish to come.",
          ],
        ],
        scenario: {
          title: "The missing bus fare",
          lenses: [
            "I’m glad someone keeps track of the bills. I still want to decide when I travel, and it feels embarrassing to ask my child for every fare.",
            "The adult child might be stretching limited funds or unaware of the appointment dates. Refusing access despite available money could suggest financial restriction.",
            "A cashless bus route or an inaccessible ticket app can turn a small fare into a major barrier for someone who relies on another person to pay.",
            "Can the patient access money for food and other essentials? Check privately with the supervising team and ask about immediate needs before discussing any family involvement.",
          ],
          scene:
            "An older patient says their adult child helps manage bills. They also say they missed two appointments because they could not get fare money. In private with a supervisor, what would clarify the situation?",
          options: [
            [
              "“How do you get money for a trip when you need it?”",
              "It asks about everyday access while leaving the reason open.",
            ],
            [
              "“Would you like us to thank your child for managing this?”",
              "This assumes the arrangement works before hearing what it means for the patient.",
            ],
            [
              "“Should we call the family to decide how you travel?”",
              "Involving family without checking preferences and safety could increase dependence.",
            ],
          ],
          debrief:
            "There could be hardship, misunderstanding or restriction. Explore whether other needs are unmet and raise concerns through the appropriate supervised safeguarding route.",
        },
      },
      {
        title: "Digital privacy and contact",
        refs: [0, 1],
        body: "A notification can reveal a visit even if a message contains little detail. A shared phone, an account visible on several devices or a patient portal with delegated access may make an ordinary reminder unsafe. Some people freely choose that support. Others feel unable to withdraw permission.\n\nContact preferences depend on context and can change. Asking what is safe today respects that uncertainty. If no channel is safe, a supervised care team can consider alternatives under local policy. Abrupt changes can themselves be noticed.",
        practice:
          "Identify two ways a reminder might reveal private information even if the text omits the reason for a visit.",
        quiz: [
          "What should guide the choice of a follow-up channel?",
          "Current preferences, safety and service policy",
          "The method that worked at a previous visit",
          "The fastest channel listed in the record",
          "Old contact details do not establish current safety.",
        ],
        cards: [
          [
            "Why might a generic reminder still pose a privacy concern?",
            "The sender, timing or notification preview can reveal contact with a service.",
          ],
          [
            "Does sharing a phone establish coercion?",
            "No. Ask whether sharing is voluntary and how the person wants contact handled.",
          ],
        ],
        scenario: {
          title: "Please don’t text",
          lenses: [
            "I want a reminder, but my phone lights up on the kitchen counter. Even seeing the name of this clinic would tell someone more than I want to share.",
            "A staff member might assume a short reminder contains little personal information. A person with access to the phone could learn about the visit even from a preview.",
            "Automated reminders can sit in a separate system from clinical notes. Recording a preference may leave a previously scheduled message in the queue.",
            "Who can check whether that reminder is still pending? Alert the supervisor immediately, verify what the team can change and ask privately before arranging any alternative contact.",
          ],
          scene:
            "After an appointment, a patient quietly asks that no messages go to their phone. A routine reminder is scheduled. As a student on the team, what should you do?",
          options: [
            [
              "Alert the supervising team now and clarify safe options privately.",
              "This addresses the pending reminder without assuming another channel is safe.",
            ],
            [
              "Suggest switching to the email already listed on file.",
              "That account might also be shared or monitored.",
            ],
            [
              "Assume a generic reminder will meet the request.",
              "The person specifically asked for no messages. The notification itself may matter.",
            ],
          ],
          debrief:
            "Be clear about what you can actually change. A useful response is “I’ll ask the team to check the reminder now. Is there any way you would like us to contact you?”",
        },
      },
    ],
  },
  {
    title: "Gaslighting and credibility",
    aim: "Recognize patterns of undermining while keeping uncertainty visible.",
    sources: [
      {
        name: "Paige L. Sweet · The Sociology of Gaslighting (2019)",
        url: "https://doi.org/10.1177/0003122419874843",
        note: "A sociological account of how power, stereotypes and unequal access to resources shape gaslighting. It does not provide a diagnostic test.",
      },
      {
        name: "National Domestic Violence Hotline · What is gaslighting?",
        url: "https://www.thehotline.org/resources/what-is-gaslighting/",
        note: "Examples and survivor perspectives on erosion of trust in one’s perceptions.",
      },
      {
        name: "Havi Carel & Ian James Kidd · Epistemic injustice in healthcare (2014)",
        url: "https://doi.org/10.1007/s11019-014-9560-2",
        note: "A philosophical analysis of how people can be disadvantaged as knowers in healthcare settings.",
      },
      guidance,
    ],
    lessons: [
      {
        title: "When disagreement becomes a pattern",
        refs: [0, 1],
        body: "People can remember the same conversation differently. In gaslighting, a person’s capacity to trust their own perceptions comes under repeated attack within a relationship of power. A useful clue is a shift from arguing over an event to treating one person as fundamentally incapable of knowing what happened.\n\nSociologist Paige Sweet examined how inequality can give these claims extra force. One account can have more social backing than another. A learner can take reports of harm seriously while leaving the exact motives of an absent person unresolved.",
        practice:
          "Name one detail that could fit ordinary disagreement and another that would make you want to explore a wider pattern.",
        quiz: [
          "Which observation calls for closer exploration of gaslighting?",
          "Repeated attacks on someone’s ability to judge everyday events",
          "Two people recall a date differently after a long delay",
          "A friend corrects a number using an agreed record",
          "The shift toward persistent attacks on a person’s basic credibility is especially relevant.",
        ],
        cards: [
          [
            "Why is one incorrect recollection weak evidence for gaslighting?",
            "Ordinary memory differences and mistakes can also explain it. Explore repetition, power and effects.",
          ],
          [
            "What can a helper take seriously before knowing anyone’s motives?",
            "The person’s distress, reported experiences, present safety and loss of confidence.",
          ],
        ],
        scenario: {
          title: "Two memories of Tuesday",
          lenses: [
            "I wrote Tuesday down and now everyone is debating whether I got it wrong. I need to know when to come back, and I’d like someone to hear my side.",
            "The partner may have received the revised date first. A pattern of dismissing the person’s ability to remember anything would raise a different concern than this scheduling mix-up alone.",
            "Rescheduling can leave conflicting letters, calendar entries and reminders. A service error could explain why two people each remember a different date accurately.",
            "Can the team confirm when notices went out? With your supervisor, clarify the current booking and offer a private opportunity to discuss any recurring concerns about being disbelieved.",
          ],
          scene:
            "One person remembers an appointment on Tuesday. Their partner remembers Thursday. The clinic changed the date once. A classmate calls this gaslighting. Which reply best fits the evidence?",
          options: [
            [
              "“The change could explain the mix-up. What else has been happening?”",
              "It considers a simple explanation and leaves the wider pattern open.",
            ],
            [
              "“We should decide who sounds more certain first.”",
              "Confidence can coexist with a memory error.",
            ],
            [
              "“The clinic changed the date, so we can rule out any wider issue.”",
              "An explanation for one event cannot settle what happens elsewhere.",
            ],
          ],
          debrief:
            "The calendar can help resolve this visit. It cannot establish the whole relationship. Separate the practical correction from any further concern the person wants to share.",
        },
      },
      {
        title: "Self-doubt as a consequence",
        refs: [0, 1],
        body: "Imagine a person who once made everyday decisions independently and now waits for someone else to confirm even small details. Repeated dismissal can make relying on one’s own judgment feel risky. Over time a person may become less willing to speak or act without reassurance.\n\nMany experiences can produce uncertainty, including anxiety, pain, sleep loss and unfamiliar language. Treating self-doubt as proof of its cause would repeat the error of deciding for the person. Ask about changes over time and give them room to correct your understanding.",
        practice:
          "Turn “you have lost all confidence” into an open question about a change in decision-making.",
        quiz: [
          "What can a new pattern of seeking reassurance tell us on its own?",
          "The person’s experience of decision-making may have changed",
          "Someone else caused the change intentionally",
          "The person can no longer make informed choices",
          "One behavioral change does not determine motive, diagnosis or decision-making capacity.",
        ],
        cards: [
          [
            "What is a useful baseline when someone describes losing confidence?",
            "How decisions felt and worked for that person before the change.",
          ],
          [
            "What can support someone’s self-trust in conversation?",
            "Let them describe the experience, check your understanding and invite correction.",
          ],
        ],
        scenario: {
          title: "Checking every answer",
          lenses: [
            "I keep trying to guess what counts as a good answer. I’m scared that if I say the wrong thing, someone will decide I can’t manage on my own.",
            "A helper may think frequent corrections improve accuracy. If the patient has repeatedly been told their own judgment is unreliable, seeking reassurance could feel protective.",
            "An official-looking assessment can feel like an exam. Uncertainty over who will see responses and how they affect services may make self-expression harder.",
            "Does reassurance seeking ease when the purpose of the questions is clear? Check with the supervisor, explain how responses are used and invite the patient to correct your summary.",
          ],
          scene:
            "A patient repeatedly asks whether their answer to a question about daily routines is right. In private, they say, “I used to know what I thought.” What could you say next?",
          options: [
            [
              "“How has answering these questions changed for you?”",
              "The patient can describe the change in their own terms.",
            ],
            [
              "“I’ll tell you which answer is right for each one.”",
              "That may reinforce dependence and replace the person’s own account.",
            ],
            [
              "“It sounds like someone has deliberately confused you.”",
              "The cause has not been established and this could steer the account.",
            ],
          ],
          debrief:
            "A simple invitation to correct your summary can help. “I may have missed something. What would you change in what I just said?”",
        },
      },
      {
        title: "Whose account gets believed?",
        refs: [0, 2],
        body: "When a stereotype lowers the weight given to someone’s testimony, philosophers call it testimonial injustice. A patient might describe a concrete event and be discounted because staff see a past anxiety diagnosis. The diagnosis can draw attention away from details that would have been checked for another person.\n\nCarel and Kidd describe this problem in healthcare. Try a fairness check. Imagine the same account without the label and ask whether your standard of evidence changes. Fair assessment still includes checking facts, considering alternatives and acknowledging uncertainty.",
        practice:
          "List two facts you would want to know about a complaint regardless of the person’s history.",
        quiz: [
          "Which comparison best tests for a credibility bias?",
          "The same account with and without an unrelated label",
          "Two different complaints from different clinics",
          "Two people with a different number of witnesses",
          "Holding the evidence constant helps reveal whether a stereotype changes the response.",
        ],
        cards: [
          [
            "What is testimonial injustice?",
            "Giving someone less credibility because of prejudice tied to their social identity.",
          ],
          [
            "What is the label-removal check?",
            "Consider whether you would apply the same standard if an unrelated label were absent.",
          ],
        ],
        scenario: {
          title: "A note in the chart",
          lenses: [
            "I’ve told the team twice that decisions happened without me. Now I’m wondering how calm I have to sound before someone will ask what actually happened.",
            "The trainee might be looking for an explanation for distress. Their focus on an earlier diagnosis could unfairly reduce the weight they give the patient’s account.",
            "A prominent label in a shared record can shape how several people interpret a complaint before anyone reviews the actual decision process.",
            "Would we check the same details without that chart entry? Ask the supervisor to review how choices were presented and invite the patient to describe the decisions they missed.",
          ],
          scene:
            "A patient says they were repeatedly left out of decisions. A trainee points to a past diagnosis of anxiety and says the complaint is probably exaggerated. What would improve the discussion?",
          options: [
            [
              "Ask what was said at each decision and how the team checked understanding.",
              "This moves attention to relevant events and applies a consistent standard.",
            ],
            [
              "Ask whether the patient is generally considered easy to work with.",
              "A popularity judgment can reproduce the same credibility bias.",
            ],
            [
              "Take the complaint as proof that a specific staff member acted maliciously.",
              "Taking a report seriously still leaves questions about what happened and why.",
            ],
          ],
          debrief:
            "Keep the original concern visible in supervision. The team can examine its decision process while avoiding a premature conclusion about any person’s intentions.",
        },
      },
      {
        title: "Making room for words",
        refs: [0, 2, 3],
        body: "Sometimes people lack a shared vocabulary for describing harm. They may have words for each event yet struggle to explain how several apparently ordinary events fit together. A related idea, hermeneutical injustice, describes gaps in collective understanding shaped by unequal participation in making that understanding.\n\nA person may say “I feel smaller every week” before they have a name for the pattern. Start with their words. You can offer a possible term with permission and accept it if the term does not fit. A familiar label can be useful, but the details still matter.",
        practice:
          "Explain the difference between lacking words for an experience and having your words unfairly discounted.",
        quiz: [
          "What is the main risk of imposing a label too early?",
          "The helper’s interpretation can crowd out the person’s own meaning",
          "The person may use a shorter phrase",
          "The discussion may include concrete examples",
          "A label can focus attention so tightly that contrary or more important details disappear.",
        ],
        cards: [
          [
            "How can a gap in shared concepts affect a report of harm?",
            "A person may struggle to communicate a pattern even when they can describe individual events.",
          ],
          [
            "How can a term be offered without imposing it?",
            "Ask permission, explain it tentatively and invite the person to reject or revise it.",
          ],
        ],
        scenario: {
          title: "“I feel smaller”",
          lenses: [
            "I lose a little more say over my day each week. I’m worried that if I use a big word for it, other people will start deciding what happens next.",
            "A listener may hope a familiar term will make support easier to find. Pressing for agreement with that term can make the patient feel unheard again.",
            "Services organized around fixed categories may make it hard to request help for ordinary activities that have gradually become difficult or unsafe.",
            "Which choices have changed over the past few weeks? With your supervisor, use the patient’s own phrasing, explore current safety and offer support without requiring a particular label.",
          ],
          scene:
            "A fictional patient says, “I feel smaller every week, but abuse feels like the wrong word.” In a supervised discussion, which response preserves their meaning?",
          options: [
            [
              "“We can use your words. What does a smaller week look like?”",
              "It follows their description and asks for an example.",
            ],
            [
              "“Let’s settle on a term before discussing what happened.”",
              "A label is unnecessary for listening and support.",
            ],
            [
              "“If that word feels wrong, it must just be conflict.”",
              "This substitutes a second label and closes off exploration.",
            ],
          ],
          debrief:
            "A patient can decline a term and still want help. Listen for effects on daily life and check any immediate safety concerns with the supervising team.",
        },
      },
    ],
  },
  {
    title: "Power inside institutions",
    aim: "Examine how routines, labels and complaint systems can magnify or reduce harm.",
    sources: [
      {
        name: "Carly P. Smith & Jennifer J. Freyd · Institutional betrayal (2014)",
        url: "https://doi.org/10.1037/a0037564",
        note: "A conceptual review of harm connected to institutions people rely on. Each concern still needs a fair response.",
      },
      {
        name: "WHO · Patient safety rights charter (2024)",
        url: "https://www.who.int/publications/i/item/9789240093249",
        note: "A framework for rights and participation in safe care. It is not a local reporting protocol.",
      },
      guidance,
      {
        name: "Carel & Kidd · Epistemic injustice in healthcare (2014)",
        url: "https://doi.org/10.1007/s11019-014-9560-2",
        note: "Examines the effect of unequal credibility and participation in healthcare.",
      },
    ],
    lessons: [
      {
        title: "A second source of harm",
        refs: [0, 1],
        body: "Carly Smith and Jennifer Freyd use institutional betrayal to describe harm involving an institution people depend on. A service may fail to protect someone or respond to a concern in a way that compounds the original harm. The person may still need the very service they distrust.\n\nSeparate the original event from the response. For example, a person raises a privacy concern and then receives no information about how to obtain care while it is reviewed. The uncertainty can affect future attendance. Explore both experiences without deciding the complaint in advance.",
        practice:
          "Draw two short timelines, one for a fictional concern and one for the service response. Where could the second have reduced harm?",
        quiz: [
          "Which question specifically explores the institutional response?",
          "What changed after you raised the concern?",
          "What first brought you to the clinic?",
          "Which part of the building was busiest?",
          "The response after disclosure can shape trust and access independently of the initial event.",
        ],
        cards: [
          [
            "What is institutional betrayal?",
            "Harm linked to the acts or omissions of an institution someone relies on, including mishandling a report.",
          ],
          [
            "Why might a person keep using a service they distrust?",
            "They may depend on it or have few practical alternatives. Continued use does not settle the concern.",
          ],
        ],
        scenario: {
          title: "Still waiting for a reply",
          lenses: [
            "I used to look forward to that group. Every week I wonder where my name ends up, and staying away feels like the one decision I can control.",
            "The team may be waiting for a privacy review. The silence could leave the patient feeling dismissed even if staff believe they are working on the issue.",
            "Separate complaints and attendance systems can leave no obvious person responsible for helping someone stay connected while a concern is reviewed.",
            "Who can explain access to attendance records now? Ask the supervisor to identify a named contact and explore whether a different form of support would help in the meantime.",
          ],
          scene:
            "Six weeks after a privacy complaint, a patient says they have stopped attending a group because they cannot find out who sees attendance records. What issue needs attention alongside the complaint?",
          options: [
            [
              "How unresolved uncertainty is affecting current access to support.",
              "The person has identified a present consequence that can be raised now.",
            ],
            [
              "Whether a formal finding has already determined the person’s motivation.",
              "A formal finding is unnecessary to explore a barrier to attendance.",
            ],
            [
              "Whether returning to the group would mean the complaint is withdrawn.",
              "Attendance and the decision to pursue a concern are separate choices.",
            ],
          ],
          debrief:
            "With supervision, identify who can explain the actual privacy arrangements. Offer a clear next point of contact without promising an outcome or sharing unnecessary details.",
        },
      },
      {
        title: "The story a label can hide",
        refs: [1, 3],
        body: "Labels can travel further than the observations that prompted them. Describing a person as “difficult” gives a new team a ready-made explanation for future disagreements. It leaves out what the person requested, which barriers they faced and how the service responded.\n\nPractice separating three kinds of information. An observation describes an event. An attributed report identifies who said what. An interpretation proposes a meaning that could be wrong. In a learning exercise, changing a label into these parts can reveal the next useful question.",
        practice:
          "Rewrite “refuses help” using only these facts. An appointment was offered at 8 a.m. The person asked for an afternoon appointment.",
        quiz: [
          "Which sentence most clearly identifies the source of a report?",
          "The patient said the morning bus arrives after nine.",
          "The patient seems unmotivated to travel.",
          "Morning travel will always be impossible.",
          "The words “the patient said” identify who supplied the information and limit the claim to what was reported.",
        ],
        cards: [
          [
            "What does an interpretive label often omit?",
            "Specific behavior, context, the person’s stated needs and other plausible explanations.",
          ],
          [
            "How does a report differ from a direct observation?",
            "A report identifies what someone told you. An observation identifies what you witnessed yourself.",
          ],
        ],
        scenario: {
          title: "The appointment list",
          lenses: [
            "I asked for an afternoon because I do want to be seen. I’m worried the next person who reads my file will think I’ve given up on care.",
            "A scheduler may be dealing with few openings. Describing the patient as uncooperative adds a judgment that the two declined times cannot establish.",
            "A booking system may count declined slots automatically while hiding the person’s preferred time in a separate field. A summary can then lose important context.",
            "Where is the afternoon request recorded? Ask the supervisor to review the wording and have the team check which appointment times would work for the patient.",
          ],
          scene:
            "A teaching note reads “uncooperative with appointments.” The fictional record shows two declined morning slots and a request for afternoons. Which summary preserves the evidence?",
          options: [
            [
              "Two morning slots declined. Afternoon appointment requested.",
              "It retains the relevant events and the patient’s stated preference.",
            ],
            [
              "Patient persistently avoids available care.",
              "This infers a motive and overlooks the request.",
            ],
            [
              "Unable to attend mornings because of work.",
              "This sounds sympathetic but adds a reason that was never given.",
            ],
          ],
          debrief:
            "An accurate account can be both concise and humane. The next question could be “Which times would work for you, and is there anything else we should take into account?”",
        },
      },
      {
        title: "Who controls the conversation?",
        refs: [1, 2],
        body: "The person who understands a system’s language can influence which choices are heard. A relative who interprets may be trying to help, but can also unintentionally summarize, omit sensitive concerns or speak for someone. There is no need to infer bad intent to recognize this risk.\n\nFor sensitive discussions involving possible abuse, NICE recommends professional interpreters and privacy. A student can alert the supervising team to communication needs. Give the person time, address them directly and check which communication arrangements feel safe.",
        practice:
          "Describe one benefit and one limitation of a familiar person helping at an appointment. How would you preserve the patient’s own voice?",
        quiz: [
          "Why use an independent professional interpreter for a sensitive conversation?",
          "To support accurate communication and privacy",
          "To determine who is telling the truth",
          "To decide which care option the patient should choose",
          "Interpreters facilitate communication. Assessing credibility or choosing care is outside that function.",
        ],
        cards: [
          [
            "What risk can arise when the only interpreter is a relative?",
            "Sensitive information may be omitted or unsafe to share, even when the relative wants to help.",
          ],
          [
            "Who should be addressed when working with an interpreter?",
            "Speak directly to the person receiving care and allow time for interpretation and questions.",
          ],
        ],
        scenario: {
          title: "One voice fills the room",
          lenses: [
            "I appreciate my relative helping me get here. There are things I would rather explain myself, and I don’t know how to ask for time alone.",
            "The relative may believe rapid answers make the visit easier. They could also be filtering sensitive information. Their speaking speed alone cannot distinguish those possibilities.",
            "Limited interpreter availability and rushed appointments can put relatives in charge of communication by default, even where everyone would prefer another arrangement.",
            "Can the patient communicate privately in their preferred language? Ask the supervisor to arrange a qualified interpreter and check whether the proposed interpreter is acceptable to the patient.",
          ],
          scene:
            "A relative answers every question for a patient who speaks little of the clinic’s main language. The planned discussion involves private matters. What could a student reasonably suggest to the supervisor?",
          options: [
            [
              "Arrange a qualified interpreter and a safe opportunity to speak privately.",
              "This supports the patient’s voice without accusing the relative.",
            ],
            [
              "Ask the relative to translate only the most important choices.",
              "Someone else would still select what the patient hears.",
            ],
            [
              "Treat the patient’s silence as permission to continue through the relative.",
              "Silence in a language barrier does not establish a preference.",
            ],
          ],
          debrief:
            "Use the service’s accessible communication process. Ask the patient about the interpreter arrangement and check whether there are privacy concerns.",
        },
      },
      {
        title: "Can someone disagree safely?",
        refs: [0, 1, 3],
        body: "A feedback system can look open on paper while being hard to use in practice. If a person has to raise a concern only through the staff member involved, they may worry about losing care or being treated differently. A low number of complaints can reflect satisfaction, silence or both.\n\nLook for another route, accessible information, a response process and a way to continue appropriate care. For learners, the key skill is to ask a supervisor or designated lead how these safeguards work. Local rules govern what must be reported and who can receive details.",
        practice:
          "Design one way to evaluate a feedback system beyond counting complaints. Explain how you would include people who have stopped attending.",
        quiz: [
          "Why might fewer complaints follow a change that made reporting harder?",
          "Access to reporting can change the count independently of harm",
          "Fewer complaints always indicate better outcomes",
          "Only the number of people receiving care affects the count",
          "Observed reports depend on experiences, willingness and opportunity to report.",
        ],
        cards: [
          [
            "Why is complaint volume alone a weak safety measure?",
            "The number depends both on events and on how safely and easily people can report them.",
          ],
          [
            "What is a conflict of interest in a complaint pathway?",
            "The person responsible for receiving or judging a concern may have a stake in its outcome.",
          ],
        ],
        scenario: {
          title: "The only name on the form",
          lenses: [
            "I still need these appointments. If the person I’m worried about sees my complaint first, I’m afraid I’ll have to choose between speaking up and coming back.",
            "The named contact may be a routine administrative choice. Even if they intend to act fairly, their involvement in the concern creates a potential conflict of interest.",
            "Routing every concern through one person can discourage reporting. Low complaint numbers may conceal barriers experienced by people who depend on continuing care.",
            "Which independent contact can explain the process and its privacy limits? Ask an appropriate supervisor or designated lead to clarify options for raising concerns while maintaining access to care.",
          ],
          scene:
            "A patient worries that raising a concern will affect future appointments. The only contact listed is the person involved. What is the best supervised next step?",
          options: [
            [
              "Check for an independent route and clarify how continued care is handled.",
              "It addresses the possible conflict and the patient’s immediate worry.",
            ],
            [
              "Promise that nobody in the clinic will ever know about the concern.",
              "It may be impossible to keep that promise or meet reporting obligations.",
            ],
            [
              "Suggest waiting until the patient no longer needs the service.",
              "Dependence on ongoing care can make that delay effectively indefinite.",
            ],
          ],
          debrief:
            "Acknowledge the concern, explain your role and get appropriate guidance. If the usual supervisor is involved, use the designated alternative route. Urgent safety issues require prompt escalation.",
        },
      },
    ],
  },
];
