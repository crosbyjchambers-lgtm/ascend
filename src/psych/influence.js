export default [
  {
    title: "Persuasion and pressure",
    aim: "Identify what makes a choice feel constrained and how to give someone room to decide.",
    sources: [
      {
        name: "National Commission · 1979 · The Belmont Report",
        url: "https://www.hhs.gov/ohrp/regulations-and-policy/belmont-report/read-the-belmont-report/index.html",
        note: "The US research ethics report distinguishes coercion, undue influence and voluntary consent in studies involving people.",
      },
      {
        name: "Dennis Regan · 1971 · Effects of a favor and liking on compliance",
        url: "https://doi.org/10.1016/0022-1031(71)90025-4",
        note: "A laboratory study separated some effects of receiving a favor from liking the person who offered it.",
      },
      {
        name: "Worchel, Lee & Adewole · 1975 · Effects of supply and demand on ratings of object value",
        url: "https://doi.org/10.1037/0022-3514.32.5.906",
        note: "Participants rated cookies under different supply conditions, a narrow test of how scarcity can affect perceived value.",
      },
      {
        name: "Cialdini & Goldstein · 2004 · Social influence, compliance and conformity",
        url: "https://doi.org/10.1146/annurev.psych.55.090902.142015",
        note: "This review examines motives for going along with others, including accuracy, affiliation and a positive self-image.",
      },
    ],
    lessons: [
      {
        title: "When a yes carries a cost",
        refs: [0],
        body: "Persuasion offers reasons a person can weigh. A useful test of freedom is to ask what the person expects will happen if they decline. Even a polite invitation can feel compulsory to someone who depends on the person asking.\n\nIn research ethics, the Belmont Report describes coercion as an intentional threat of harm to secure agreement. Undue influence can involve an excessive or improper offer. A reasonable reimbursement can remove a barrier to participation. Its meaning depends on context. If someone feels unable to refuse, pause and seek clarification before assigning motives or accepting consent.",
        practice:
          "Compare an offer to cover travel costs with a warning that refusing a survey will cost someone their place in a class. Which consequence needs checking first?",
        quiz: [
          "A volunteer signs a form but believes declining will affect their care. What remains in doubt?",
          "Whether the decision was voluntary",
          "Whether the form captured a signature",
          "Whether the volunteer heard an invitation",
          "A signature records agreement. The expected penalty raises a separate question about freedom to choose.",
        ],
        cards: [
          [
            "What question tests whether refusal feels possible?",
            "Ask what the person expects would happen if they declined.",
          ],
          [
            "Does reimbursing a research participant establish undue influence?",
            "No. Consider the size, purpose and circumstances of the offer and whether it compromises voluntary choice.",
          ],
        ],
        scenario: {
          title: "The extra appointment",
          scene:
            "A patient in a teaching clinic tells a student, “I signed up for the study because I need my follow-up appointment.” The student has no role in scheduling. What should the student do first?",
          lenses: [
            "I waited weeks for this appointment. The study invitation arrived with my appointment letter, so saying yes felt safer than risking another delay.",
            "The recruiter might have thought the distinction was clear. If patients report being told that refusal costs them care, the supervisor should investigate possible pressure.",
            "When research and care use the same letterhead, waiting room and staff, a patient can reasonably perceive one process even if scheduling and enrollment are separate.",
            "What was actually communicated about scheduling? Review the invitation with the participant and arrange a private conversation with an independent staff member before any decision.",
          ],
          options: [
            [
              "Ask the supervisor to pause enrollment and clarify how appointments are assigned.",
              "This addresses the feared consequence within the student’s role and leaves the decision open.",
            ],
            [
              "Review the study’s possible benefits before asking about the appointment.",
              "Potential benefits leave the concern about losing care unresolved.",
            ],
            [
              "Personally guarantee that the appointment date will stay the same.",
              "Reassurance can help, but the student lacks the authority to promise a date.",
            ],
          ],
          debrief:
            "The link between research and access to care is the concern. Its source is still unknown. A student might say, “Let’s check that with my supervisor before you decide. What were you told about follow-up?”",
        },
      },
      {
        title: "The pull of a favor",
        refs: [1, 3],
        body: "Reciprocity is the expectation that people return help they receive. It supports cooperation, yet someone may interpret a gift as a debt even if no repayment was mentioned. In Dennis Regan’s experiment, participants who received a small favor were more likely to comply with a later request. Liking the requester could not fully explain the result.\n\nA lab average cannot tell us why a particular person agreed. Someone who accepts a ride and then offers to join a project might genuinely want to help. Ask whether the choice would stay the same if the favor had never happened.",
        practice:
          "Imagine a friend helped you move and now wants a public endorsement. Say one sentence that expresses gratitude while keeping the endorsement a separate decision.",
        quiz: [
          "Which observation most directly suggests felt obligation?",
          "“I owe her, even though I would rather decline.”",
          "“I enjoy working on this kind of project.”",
          "“She has useful experience in this area.”",
          "“I owe her” explicitly connects an unwanted commitment to a debt. Interest and expertise offer different reasons to agree.",
        ],
        cards: [
          [
            "Why can gratitude complicate a later request?",
            "Someone may feel pressure to repay kindness even when the request conflicts with their preferences.",
          ],
          [
            "How could you check whether a favor is affecting your choice?",
            "Imagine deciding without the favor and compare the reasons you would give in each case.",
          ],
        ],
        scenario: {
          title: "The thank-you video",
          scene:
            "A former participant credits a support group with helping them make friends. Asked to record a public video, they tell a trainee, “I hate being on camera, but I owe everyone.” What would best preserve their choice?",
          lenses: [
            "I finally feel like I belong somewhere. A recording makes me uncomfortable, yet I worry people will think I took their help for granted if I decline.",
            "The organizer may genuinely value a success story and welcome a refusal. Repeated requests after hesitation could suggest that publicity is taking priority over choice.",
            "When the same team provides support and collects testimonials, participants may feel that their relationship with the group depends on making the staff happy.",
            "Has anyone explained what changes if the participant declines? Verify the group’s policy, offer a private way to decline and check whether any recording already exists.",
          ],
          options: [
            [
              "Acknowledge their gratitude and ask whether they want to participate at all.",
              "This separates appreciation for the group from permission to share a personal story.",
            ],
            [
              "Offer to shorten the video so the favor feels easier to return.",
              "A shorter recording still treats repayment as expected.",
            ],
            [
              "Suggest an audio clip and start discussing what they could say.",
              "Another format may help later, after checking whether the person wants any public role.",
            ],
          ],
          debrief:
            "The phrase “I owe everyone” is a clue to check, even if the invitation was well meant. Try, “You can be grateful and still want privacy. Would you like help asking the organizer about declining?”",
        },
      },
      {
        title: "Scarcity and the rush to decide",
        refs: [2],
        body: "Scarcity can change how desirable something seems. In experiments by Stephen Worchel and colleagues, people sometimes rated identical cookies more favorably when fewer were available. A limited supply can suggest that others value the item, or make a disappearing option feel especially important. The experiment cannot identify every buyer’s motive.\n\nImagine a course with two seats left. The notice tells you something about availability if it is accurate. Quality depends on the teaching, content and your needs. A deadline can be real while the claim about quality remains weak. Evaluate those claims separately.",
        practice:
          "A workshop closes registration tonight. Identify one source for checking the deadline and another for checking what students actually learn.",
        quiz: [
          "A class is almost full. What further fact best addresses whether it teaches a useful skill?",
          "Students’ results on a relevant performance task",
          "The number of remaining seats yesterday",
          "The time the waiting list was opened",
          "A relevant performance task measures the skill more directly. Seat counts describe demand and capacity.",
        ],
        cards: [
          [
            "What did the cookie experiments vary while holding the product constant?",
            "Availability and the circumstances of changes in supply. Ratings could differ for identical cookies.",
          ],
          [
            "How can you evaluate a claim that a scarce option is better?",
            "Check the availability claim separately and look for independent evidence about outcomes and fit.",
          ],
        ],
        scenario: {
          title: "A deadline in the waiting room",
          scene:
            "A family has received an offer for an expensive learning program. A parent says, “If it weren’t excellent, the last place wouldn’t be going so fast.” They ask a trainee for an opinion. What is a useful response?",
          lenses: [
            "I keep wondering whether my child will miss a chance because I took too long to decide. A full class feels like a reassuring sign.",
            "The provider could be accurately reporting a small class limit. A deadline that repeatedly changes or claims of guaranteed improvement would deserve independent checking.",
            "Long waiting lists and uneven access to education can make a single opening feel unusually valuable. The cost of waiting may also differ between families.",
            "What evidence connects this course to the family’s goal? Look for relevant outcomes and refund terms together, then ask the child about their own preferences.",
          ],
          options: [
            [
              "Ask what outcome matters and help them identify evidence to discuss with the supervisor.",
              "This separates the family’s goal from the claim about availability and keeps the trainee within scope.",
            ],
            [
              "Check how quickly earlier classes filled as the main quality measure.",
              "Repeated demand can reflect advertising or limited capacity as well as quality.",
            ],
            [
              "Advise rejecting the offer because a deadline indicates dishonesty.",
              "A deadline can be genuine. Fraud cannot be inferred from a limited number of places.",
            ],
          ],
          debrief:
            "The parent has drawn a conclusion about effectiveness from demand. A useful question is, “What would you want to know about this program if another place opened tomorrow?”",
        },
      },
      {
        title: "When everyone seems convinced",
        refs: [3],
        body: "Social proof means using other people’s choices as evidence about what is appropriate or true. This can help when many people have independent information and face similar circumstances. It can mislead when everyone is copying one source.\n\nSuppose ten classmates recommend the same study guide. If they all read one glowing review, the ten recommendations carry less independent evidence than ten separate trials of the guide. Robert Cialdini and Noah Goldstein describe several reasons for following others. Wanting to be accurate and wanting to belong can operate together. Ask how people reached their judgments.",
        practice:
          "Imagine five accounts repeating one testimonial. Trace the claim back to its original speaker. How many independent experiences have you established?",
        quiz: [
          "Which feature strengthens the evidence behind several matching recommendations?",
          "Each person tried the options independently under similar conditions",
          "Everyone used the same striking phrase from a review",
          "The recommendation was forwarded many times in one group",
          "Independent experience can add information. Repetition can inflate the number of apparent sources.",
        ],
        cards: [
          [
            "When is social proof especially tempting?",
            "When the situation is uncertain and other people appear better informed.",
          ],
          [
            "Why might twenty glowing posts count as one observation?",
            "The posts could repeat a single testimonial, so their apparent agreement comes from a common source.",
          ],
        ],
        scenario: {
          title: "The popular coping app",
          scene:
            "A student group recommends a coping app. Four students cite the same influencer, and a fifth says the app helped them personally. A peer asks how confident they should feel about it. What is the most informative answer?",
          lenses: [
            "I want something I can use when school gets overwhelming. Hearing the same name from five friends made it sound like they had each tried it.",
            "The students may simply want to share something useful. A paid endorsement or an undisclosed connection to the app could also affect what reaches the group.",
            "A recommendation feed can show several friends the same post. Repeated exposure across accounts may give the impression that multiple independent sources reached the same conclusion.",
            "Who has actually used the app, and what happened? Separate firsthand experience from promotion, review privacy terms with the group and offer alternatives that require no account.",
          ],
          options: [
            [
              "Separate the firsthand report from the repeated endorsement and check what other evidence exists.",
              "This tracks independent accounts and leaves room to consider fit and privacy.",
            ],
            [
              "Treat each recommendation as a separate favorable result.",
              "Four recommendations trace to one source and may involve no firsthand use.",
            ],
            [
              "Use the fifth student’s experience to predict how well it will work for everyone.",
              "A personal account can generate questions, but it cannot establish a typical effect.",
            ],
          ],
          debrief:
            "One student reports direct experience. The influencer’s evidence and the app’s privacy practices remain unclear. Try, “What was helpful for you, and what does the app ask you to share?”",
        },
      },
    ],
  },
  {
    title: "Groups, authority and dissent",
    aim: "Distinguish social pressure from reliable evidence and practice speaking up when a group might be wrong.",
    sources: [
      {
        name: "Solomon Asch · 1956 · Studies of independence and conformity",
        url: "https://doi.org/10.1037/h0093718",
        note: "Line judgments under a unanimous majority show both conformity and independence in a specific experimental setting.",
      },
      {
        name: "Jerry Burger · 2009 · Replicating Milgram",
        url: "https://doi.org/10.1037/a0010932",
        note: "This partial replication used screening, safeguards and an early endpoint that restrict direct comparisons with the original experiments.",
      },
      {
        name: "Fischer and colleagues · 2011 · The bystander effect",
        url: "https://doi.org/10.1037/a0023304",
        note: "A meta-analysis found that the relationship between bystander presence and helping varies with features of the situation.",
      },
      {
        name: "Cialdini, Reno & Kallgren · 1990 · A focus theory of normative conduct",
        url: "https://doi.org/10.1037/0022-3514.58.6.1015",
        note: "Field studies on littering distinguish what people do from what they approve of and examine which information draws attention.",
      },
    ],
    lessons: [
      {
        title: "The cost of disagreeing",
        refs: [0],
        body: "Solomon Asch asked participants to compare line lengths after others had publicly offered the same incorrect judgment on selected trials. Some participants echoed the group, while many responses remained independent. Private belief and public agreement can come apart. A person might fear standing out, question their perception, or both.\n\nThe original sample and simple visual task limit generalization to real teams. During a complex discussion, colleagues may also have relevant information you missed. To tell whether agreement reflects independent reasoning, consider who spoke first and whether anyone recorded an initial view before hearing the others.",
        practice:
          "Three readers interpret an ambiguous sentence. Compare asking each to write an interpretation privately with taking turns after the most confident reader. Which process better preserves initial disagreement?",
        quiz: [
          "What can public agreement alone establish?",
          "Which judgment a person expressed in that setting",
          "Whether the person privately changed their belief",
          "Whether fear of exclusion caused the response",
          "Different private reasons can lead to the same spoken answer. A public response alone leaves the mechanism unclear.",
        ],
        cards: [
          [
            "What did Asch’s line studies reveal about independence?",
            "Some judgments shifted toward a mistaken majority, while participants also gave many independent answers.",
          ],
          [
            "Why collect independent judgments before a group discussion?",
            "This preserves initial observations that might otherwise disappear after hearing a confident majority.",
          ],
        ],
        scenario: {
          title: "The unanimous seminar",
          scene:
            "A seminar group decides that a fictional patient’s silence means agreement. You noticed that the patient asked for more time earlier in the recording. How can you contribute without assuming you know what the silence means?",
          lenses: [
            "I was trying to put my question into words. When everyone moved to the next topic, I wondered whether the time to ask had passed.",
            "The seminar participants might assume the person had finished speaking. They might also be following the most confident speaker despite private doubts about the recording.",
            "A short video can omit what happened before and after a pause. A public vote can make a tentative early interpretation sound like settled agreement.",
            "Did the patient express a preference in their own words? Replay the earlier exchange, collect independent readings and rehearse a follow-up that explicitly allows more time.",
          ],
          options: [
            [
              "Mention the earlier request and invite the group to consider another reading of the pause.",
              "You introduce overlooked evidence and leave the person’s current preference open.",
            ],
            [
              "Suggest changing the group answer to “refusal” because the patient hesitated.",
              "Hesitation alone cannot establish a refusal either.",
            ],
            [
              "Accept the majority interpretation since everyone saw the same recording.",
              "Shared exposure does not guarantee that everyone noticed or weighed the same details.",
            ],
          ],
          debrief:
            "An earlier request for time makes the group’s conclusion worth revisiting. Try, “Can we replay that part? What could we ask before treating silence as agreement?”",
        },
      },
      {
        title: "Authority and responsibility",
        refs: [1],
        body: "Authority can help coordinate work and transmit expertise. It can also make it easy to assume someone else has checked a decision. Stanley Milgram’s obedience experiments explored how people responded to an experimenter’s instructions when they believed someone might be hurt. People differed in whether they continued.\n\nJerry Burger later conducted a partial replication with careful screening and an earlier stopping point. It cannot tell us how far each participant would have gone. In a training setting, a supervisor’s confidence is one piece of information. A conflict with a safety rule calls for clarification through the appropriate channel.",
        practice:
          "Rehearse a respectful pause when a supervisor’s request appears to conflict with a written rule. State what you observed and ask who can clarify it.",
        quiz: [
          "What inference is limited by ending a replication earlier than the original study?",
          "How participants would behave beyond that endpoint",
          "Whether any instructions had been given before the endpoint",
          "Whether the researchers could record choices up to the endpoint",
          "An earlier endpoint leaves later behavior unobserved. A forecast about that behavior is an extrapolation.",
        ],
        cards: [
          [
            "Why does authority affect decisions even in skilled teams?",
            "People may treat rank as evidence of expertise or assume someone senior has already checked the risk.",
          ],
          [
            "How can a trainee question a request without judging the speaker’s motives?",
            "Name the conflict with a rule, pause the action and ask an appropriate supervisor for clarification.",
          ],
        ],
        scenario: {
          title: "The rushed handout",
          scene:
            "During a simulated handover, a senior volunteer asks you to display a training file that appears to contain a real name. The exercise requires anonymous examples. What should happen next?",
          lenses: [
            "I want to contribute to training, but seeing my name connected to a personal story would worry me even if the details seemed ordinary to the group.",
            "The volunteer may know the name is fictional or may have opened an outdated copy. Dismissing a privacy concern without checking could expose someone to harm.",
            "Similar filenames, automatic screen previews and unclear approval markings can turn a routine handover into a disclosure risk even when everyone intends to protect privacy.",
            "Can the authorized reviewer confirm the file’s origin and clearance for teaching? Keep it off the shared screen and substitute a verified fictional example while checking.",
          ],
          options: [
            [
              "Keep the file closed to the group and ask the designated supervisor to check it privately.",
              "This preserves privacy while allowing an authorized person to determine whether the name is fictional.",
            ],
            [
              "Show only the first page because a senior volunteer selected it.",
              "The first page may still reveal details. Rank alone cannot resolve the uncertainty.",
            ],
            [
              "Ask the class whether anyone recognizes the name before continuing.",
              "Sharing a possible identifier with the class would create the very exposure you are trying to avoid.",
            ],
          ],
          debrief:
            "The apparent identifier raises a specific concern. The file may be entirely fictional. Try, “I noticed a name. Can we check this copy privately before we put it on screen?”",
        },
      },
      {
        title: "Who will step in?",
        refs: [2],
        body: "When several people witness a problem, each may feel less personally responsible because someone else could respond. This is diffusion of responsibility. A second possibility is uncertainty about what is happening. Seeing other people remain calm may lead someone to doubt their interpretation.\n\nPeter Fischer and colleagues found that the bystander effect varies across situations. In some dangerous circumstances, the presence of others can provide useful support. The lesson has practical limits. If help is needed, identify a safe action within your role and check whether a specific person has taken responsibility for it.",
        practice:
          "In a role-play, several students see water spreading across a hallway. Decide who can safely alert staff and how the others will know the message was received.",
        quiz: [
          "Which thought most clearly illustrates diffusion of responsibility?",
          "“One of the other witnesses will probably report it.”",
          "“Everyone looks calm, so perhaps I misunderstood.”",
          "“I want to help but cannot reach the staff desk.”",
          "Expecting someone else to take responsibility differs from uncertainty about the event or a practical barrier to helping.",
        ],
        cards: [
          [
            "What is diffusion of responsibility?",
            "A person can feel less individually responsible when several others could also act.",
          ],
          [
            "How can a group reduce ambiguity about whether a task was done?",
            "Agree on who will take the specific safe action and ask them to confirm when it is complete.",
          ],
        ],
        scenario: {
          title: "The missing interpreter",
          scene:
            "At a simulated appointment, a patient has requested an interpreter. Each of three trainees assumed one of the others had informed the supervisor. The discussion is about to begin. What is the best next step?",
          lenses: [
            "I understand the greeting and a few words. I asked for an interpreter because I want to follow the details, but I am tired of asking again.",
            "One trainee may have heard a colleague agree to help. Others might mistake conversational fluency for comfort discussing unfamiliar or sensitive information.",
            "Without an assigned person to receive interpreter requests, each handoff can give staff the impression that arrangements are complete while the patient is still waiting.",
            "Who confirmed language support with the patient? Check the handoff record, alert the supervisor and ensure an appropriate interpreter is arranged before the substantive discussion.",
          ],
          options: [
            [
              "Tell the supervisor about the request now and confirm who will arrange language support.",
              "This gives a specific person responsibility and makes the unmet request visible before proceeding.",
            ],
            [
              "Assume someone outside the group handled it because several trainees heard the request.",
              "Many witnesses can coexist with no completed handoff.",
            ],
            [
              "Begin the discussion and decide later whether the request was essential.",
              "Waiting can exclude the patient from the very discussion they asked to understand.",
            ],
          ],
          debrief:
            "People heard the request, but no one can confirm a handoff. Try, “I’ll tell our supervisor now. Can we pause until we know how the patient wants to communicate?”",
        },
      },
      {
        title: "What a group really approves of",
        refs: [3],
        body: "A descriptive norm concerns what people usually do. An injunctive norm concerns what people approve or disapprove of. These can point in different directions. Members of a team may routinely interrupt while privately wishing everyone would listen more carefully.\n\nCialdini, Reno and Kallgren studied how cues about others’ behavior and approval affected littering in public places. Applying the distinction to classrooms is an analogy. Before claiming a group approves of a habit, compare observations with direct questions about preferences. People’s answers may still depend on how safe it feels to disagree.",
        practice:
          "Classmates often arrive late, yet most say punctuality matters. Identify the descriptive norm and the stated expectation. Think of one practical obstacle that might explain the gap.",
        quiz: [
          "A survey asks whether teammates approve of pausing to ask questions. What does it assess?",
          "Reported approval of a practice",
          "Observed frequency of the practice",
          "How often the practice improves outcomes",
          "Approval describes an injunctive norm. Frequency requires behavioral data, and outcomes need a further measure.",
        ],
        cards: [
          [
            "How do descriptive and injunctive norms differ?",
            "Descriptive norms concern common behavior. Injunctive norms concern approval or disapproval.",
          ],
          [
            "Does widespread silence in meetings show that everyone likes the format?",
            "Silence is an observation. Ask about preferences in a way that makes disagreement safe.",
          ],
        ],
        scenario: {
          title: "The quiet feedback form",
          scene:
            "A team leader says, “No trainees ask for breaks, so everyone prefers to keep going.” A private survey suggests many would welcome a pause. What is the most careful interpretation?",
          lenses: [
            "I would welcome ten minutes to regroup. I hesitate to ask because I am new and I cannot tell whether taking a break affects how I am evaluated.",
            "The leader may want to finish promptly for commuters. If people report criticism after asking for a pause, concerns about freedom to speak deserve attention.",
            "Trainees can face conflicting pressures from scheduled transport, accessibility needs and evaluations. An anonymous survey may reach only some people affected by the schedule.",
            "Who answered the survey, and what alternatives were offered? Invite confidential feedback through someone outside the evaluation process and compare preferences after a short trial.",
          ],
          options: [
            [
              "People rarely ask publicly, and the survey suggests some would prefer a break.",
              "This keeps two kinds of evidence separate and avoids assigning a single motive.",
            ],
            [
              "The survey proves all trainees secretly oppose the leader’s approach.",
              "The survey captures some preferences and cannot establish everyone’s opinion or motive.",
            ],
            [
              "The public behavior should outweigh the survey because actions reveal true preferences.",
              "Public behavior can reflect practical constraints, uncertainty or pressure as well as preference.",
            ],
          ],
          debrief:
            "There is a gap between a visible pattern and reported preferences. The reason is still open. A useful next step is to ask, “Could we try a scheduled pause and collect anonymous feedback afterward?”",
        },
      },
    ],
  },
  {
    title: "Misinformation and uncertainty",
    aim: "Check a compelling claim, explain a correction and assess the limits of judgments about honesty.",
    sources: [
      {
        name: "Fazio and colleagues · 2015 · Knowledge does not protect against illusory truth",
        url: "https://doi.org/10.1037/xge0000098",
        note: "Repeated statements sometimes received higher truth ratings even when participants had relevant knowledge.",
      },
      {
        name: "Ecker and colleagues · 2022 · The psychological drivers of misinformation belief and its resistance to correction",
        url: "https://doi.org/10.1038/s44159-021-00006-y",
        note: "This review covers why mistaken explanations persist and how corrections can support understanding.",
      },
      {
        name: "Amos Tversky & Daniel Kahneman · 1974 · Judgment under uncertainty",
        url: "https://doi.org/10.1126/science.185.4157.1124",
        note: "The authors examine mental shortcuts including reliance on examples that come easily to mind.",
      },
      {
        name: "Charles Bond & Bella DePaulo · 2006 · Accuracy of deception judgments",
        url: "https://doi.org/10.1207/s15327957pspr1003_2",
        note: "A meta-analysis found modest average accuracy when people judged whether others were telling the truth.",
      },
    ],
    lessons: [
      {
        title: "Familiarity can feel like truth",
        refs: [0],
        body: "Repeated claims can become easier to process. That ease can feel like evidence of truth, especially when the original source has faded from memory. Researchers call the change in perceived accuracy the illusory truth effect.\n\nLisa Fazio and colleagues found that repetition could influence ratings even for claims participants had enough knowledge to evaluate. Some people still recognized errors. When an assertion about psychology feels familiar, try recalling where it came from. Then compare it with a credible review or primary study and check whether the original claim matches what was measured.",
        practice:
          "Imagine the same claim appearing in a video, a caption and a newsletter. All three cite one magazine story. What would you need to establish that a separate research team observed the effect?",
        quiz: [
          "A statement sounds increasingly true after weekly repetition. What has most clearly changed?",
          "How familiar the statement feels",
          "How many independent studies support it",
          "How accurate the original measurement was",
          "Exposure increases familiarity. The amount or quality of evidence may be unchanged.",
        ],
        cards: [
          [
            "What is the illusory truth effect?",
            "Repeated exposure can increase a statement’s perceived accuracy, even when no new evidence appears.",
          ],
          [
            "A psychology fact sounds familiar but you cannot recall a source. What should you check?",
            "Trace it to a credible source, check what was measured and look for independent support.",
          ],
        ],
        scenario: {
          title: "The familiar statistic",
          scene:
            "A classmate repeats a precise statistic about trust from a widely shared graphic. You recognize the number but cannot remember the study. How should your team handle it in a presentation?",
          lenses: [
            "I rehearsed this number several times and now it sounds obvious. I worry my teammates will think I wasted their work if I question it so late.",
            "A teammate may have seen a legitimate study summarized poorly. Someone sharing the graphic may also have selected a striking figure while omitting qualifications.",
            "Presentation deadlines and compact slides can strip a number of its original population and measurement. A citation repeated across sites may trace to one graphic.",
            "Can anyone locate the definition of trust used in the original study? Ask the team to check the source together and remove the estimate pending verification.",
          ],
          options: [
            [
              "Trace the statistic to its sample and measurement or leave it out.",
              "This avoids presenting a precise estimate without knowing what it represents.",
            ],
            [
              "Use the number with a note that many psychology accounts share it.",
              "Popularity does not identify a study, population or method.",
            ],
            [
              "Classify the claim as false because the original source is hard to find.",
              "Missing verification warrants uncertainty. It cannot by itself establish falsity.",
            ],
          ],
          debrief:
            "Recognition can be mistaken for verification. Ask, “Who counted what, in which group, and which finding does this number summarize?” Remove unsupported precision if the answers are unavailable.",
        },
      },
      {
        title: "Why corrections sometimes fade",
        refs: [1],
        body: "A mistaken explanation can keep shaping conclusions after someone accepts a correction. This is called the continued influence effect. Removing a claim can leave a gap in the story a person uses to understand what happened. The earlier explanation may still be easier to retrieve.\n\nUllrich Ecker and colleagues reviewed research on correcting misinformation. A clear correction can identify the specific error and supply an accurate alternative when one is available. If the cause is unknown, it is legitimate to leave that gap open. A satisfying but invented explanation creates another problem.",
        practice:
          "A school trip was reported canceled because of low interest. The school confirms that its bus broke down. Practice a two-sentence correction that explains what changed and where the update came from.",
        quiz: [
          "Which observation best illustrates continued influence?",
          "Someone accepts the correction but later reasons from the old claim",
          "Someone missed the update and repeats the original account",
          "Someone checks the source before forming any view",
          "The key is that a correction was received and accepted, yet the old explanation continues to influence reasoning.",
        ],
        cards: [
          [
            "Why might an old explanation continue to influence reasoning?",
            "It may still fill a gap in the person’s understanding or come to mind more readily than the correction.",
          ],
          [
            "How should a correction handle an unknown cause?",
            "State what is verified, identify what was wrong and leave the cause open until credible evidence is available.",
          ],
        ],
        scenario: {
          title: "The rescheduled session",
          scene:
            "A group believed a workshop was moved because its instructor had resigned. The center confirms the instructor is still teaching and that a broken heater closed the room. Someone now worries all future workshops will be canceled. What update helps most?",
          lenses: [
            "I arranged time off to attend. I heard the room update, but I am still planning around the possibility that the instructor will disappear.",
            "The person who first shared the rumor may have misunderstood a cancellation. Ongoing repetition could reflect missed updates or a separate concern worth clarifying.",
            "Schedule changes sent through different channels can leave accurate and outdated messages circulating together. Participants may have unequal access to the most recent announcement.",
            "Which dates have actually been confirmed, and what remains tentative? Share the center’s current schedule in an accessible format and ask what uncertainty still affects planning.",
          ],
          options: [
            [
              "Share the center’s explanation about the heater and point to the updated schedule.",
              "This supplies a verified cause and a way to check the specific worry.",
            ],
            [
              "Tell the group the resignation story was wrong and leave the change unexplained.",
              "The correction is accurate, but it leaves a gap about why the workshop moved.",
            ],
            [
              "Promise all remaining workshops will go ahead because the instructor is still teaching.",
              "Future dates could change for many reasons. The evidence supports a narrower update.",
            ],
          ],
          debrief:
            "The earlier story may still shape expectations. Try, “The center says the room closed for repairs. The instructor is still teaching. Shall we look at the revised dates together?”",
        },
      },
      {
        title: "A vivid example and a missing denominator",
        refs: [2],
        body: "The availability heuristic is a shortcut for estimating how common something is by how easily examples come to mind. Vivid or recent stories can be especially easy to retrieve. Amos Tversky and Daniel Kahneman explored why this can distort judgments even when the examples themselves are true.\n\nImagine hearing about three mistakes at a busy center and one at a smaller one. To compare rates, ask how many comparable visits each center handled over the same period. Also check how mistakes were detected and recorded. Better reporting can raise the visible count even when the underlying rate stays unchanged.",
        practice:
          "Center A recorded 4 errors in 400 visits. Center B recorded 2 in 100. Calculate each percentage, then identify a reason to check the reporting procedures before comparing them.",
        quiz: [
          "A dramatic story makes an event feel common. Which evidence would best check that impression?",
          "A representative count of events and comparable opportunities",
          "A more detailed account from the same witness",
          "The number of times the story was shared",
          "A rate needs both events and opportunities. Detail and repetition can increase vividness without clarifying frequency.",
        ],
        cards: [
          [
            "What mental shortcut links ease of recall to estimated frequency?",
            "The availability heuristic. Memorable examples may feel more common than they are.",
          ],
          [
            "Four errors in 400 visits versus two in 100. Which recorded rate is higher?",
            "Two in 100 is 2%, compared with 1% for four in 400. Check comparability and uncertainty before drawing broader conclusions.",
          ],
        ],
        scenario: {
          title: "Three difficult appointments",
          scene:
            "A trainee recalls three appointments in which a particular form caused confusion and concludes most patients struggle with it. Their mentor asks how to investigate. What would help most?",
          lenses: [
            "I knew what the question meant but could not tell which box matched my situation. I hesitated because I did not want my answer recorded incorrectly.",
            "A trainee might have spotted a recurring design problem. Recent frustrating visits could also make a particular pattern easier to remember than uneventful encounters.",
            "Small print, limited language options and a rushed check-in may all affect completion. Cases where people quietly leave blanks can escape staff attention.",
            "Do observed difficulties cluster around one question, format or setting? Use approved anonymous examples to compare patterns and offer a clearer version for supervised testing.",
          ],
          options: [
            [
              "Define confusion consistently and compare its frequency across a representative set of visits.",
              "A defined outcome and an appropriate denominator make the frequency claim testable.",
            ],
            [
              "Ask the team to recall its most striking examples of confusion.",
              "Memorable stories may reveal useful issues, but the recall method favors unusual cases.",
            ],
            [
              "Interview only the three people involved to estimate the overall proportion.",
              "Those interviews might explain the problem. A sample selected for difficulty cannot estimate the overall rate.",
            ],
          ],
          debrief:
            "Those three experiences matter, even if they represent a small fraction of visits. In a supervised exercise, ask, “Out of how many visits did this happen, and did we apply the same definition each time?”",
        },
      },
      {
        title: "When two records disagree",
        refs: [3],
        body: "A pause, a change in tone or an averted gaze can have many explanations. A person may be translating, recalling a detail, managing anxiety or observing a cultural convention. An inconsistency also leaves open whether a mistake was deliberate.\n\nCharles Bond and Bella DePaulo combined studies of deception judgments and found average accuracy around 54% across the included tasks. That figure describes a research average. It cannot tell you the probability that a particular person is lying. In a care conversation, clarify what matters, distinguish the source of each detail and seek guidance if a discrepancy affects safety.",
        practice:
          "A referral gives a Monday date and a booking form lists Tuesday. Give two ways both could be accurate and one neutral question to check what each date refers to.",
        quiz: [
          "Two accounts differ about a date. Which conclusion is justified from that fact alone?",
          "The date needs clarification",
          "The speaker deliberately changed the date",
          "The later account is more reliable",
          "A discrepancy establishes a difference. It leaves intent and the correct date unresolved.",
        ],
        cards: [
          [
            "What should you compare before deciding why two records disagree?",
            "Check who supplied each detail, when it was recorded and whether the entries refer to the same event.",
          ],
          [
            "Can a research average of 54% accuracy give the odds that this speaker is lying?",
            "No. An average across judgments in studies is different from the probability of a specific claim being false.",
          ],
        ],
        scenario: {
          title: "Two dates on the form",
          scene:
            "In a training interview, a participant says an event happened on Tuesday. Their form says Thursday. They look down and pause when asked about it. What would be a fair response?",
          lenses: [
            "I am trying to remember whether Tuesday was the day it happened or the day I called. Looking down helps me concentrate when I feel rushed.",
            "The interviewer may be trying to reconcile a genuine discrepancy. A prior expectation of dishonesty could also make an ordinary pause seem unusually significant.",
            "A form may ask for a reporting date while the interviewer asks about the event. A copied entry or an unclear heading can create an apparent contradiction.",
            "Do both dates refer to the same milestone? Check the wording of the form and invite the participant to distinguish events, allowing uncertainty to remain documented.",
          ],
          options: [
            [
              "Describe the two dates neutrally and allow time to recall what each refers to.",
              "This asks about the discrepancy without inferring deception from the pause.",
            ],
            [
              "Treat the signed form as more accurate because it looks more deliberate.",
              "Written records can contain errors or refer to a different event.",
            ],
            [
              "Treat the spoken answer as more accurate because it was spontaneous.",
              "Spontaneity cannot establish accuracy. Both sources still need clarification.",
            ],
          ],
          debrief:
            "The date mismatch is verifiable. Its cause remains unknown. Try, “I heard Tuesday and see Thursday here. Could these refer to different events? It’s okay if you’re unsure.”",
        },
      },
    ],
  },
];
