export default [
  {
    title: "Testing claims about dark psychology",
    aim: "Turn a claim about hidden motives into an observation, a competing explanation and a question you can check.",
    sources: [
      {
        name: "Vrij, Hartwig & Granhag · 2019 · Reading Lies",
        url: "https://doi.org/10.1146/annurev-psych-010418-103135",
        note: "Reviews why nonverbal cues to deception tend to be weak and unreliable.",
      },
      {
        name: "Bond & DePaulo · 2006 · Accuracy of Deception Judgments",
        url: "https://doi.org/10.1207/s15327957pspr1003_2",
        note: "Combines judgments from 24,483 people in research settings and distinguishes accuracy for lies from accuracy for truths.",
      },
      {
        name: "Nickerson · 1998 · Confirmation Bias",
        url: "https://doi.org/10.1037/1089-2680.2.2.175",
        note: "Reviews how expectations affect both the evidence people seek and how they interpret it.",
      },
      {
        name: "Funder & Ozer · 2019 · Evaluating Effect Size in Psychological Research",
        url: "https://doi.org/10.1177/2515245919847202",
        note: "Explains how effects can matter across many encounters while offering little certainty about one event.",
      },
    ],
    lessons: [
      {
        title: "From a label to an observation",
        refs: [0, 2],
        body: "“Dark psychology” is a popular umbrella term for topics such as exploitation, deception and coercion. It has no single agreed scientific definition or diagnostic test. Start by separating three layers of a story. What happened? What impact did someone report? What motive are you guessing?\n\nConsider a companion answering several questions directed to a patient. You can count the interruptions. The patient might say they felt relieved, silenced or both. Their experience matters even while the companion’s purpose remains unclear. A specific description lets a supervisor consider other explanations and address the impact.",
        practice:
          "Mentally rewrite “The visitor was controlling” using just what a camera could capture. Then ask what the camera would miss.",
        quiz: [
          "Which statement is most directly observable?",
          "The visitor answered two questions addressed to Lee.",
          "The visitor wanted to speak on Lee’s behalf.",
          "Lee felt unable to disagree with the visitor.",
          "The words and turn count are observable. Purpose and experience need separate evidence.",
        ],
        cards: [
          [
            "What three layers help unpack a claim of manipulation?",
            "The observable event, the reported impact and the proposed motive.",
          ],
          [
            "When someone says, “They made me feel small,” what is directly supported?",
            "The speaker reports feeling belittled. Take that seriously while keeping the other person’s intent open.",
          ],
        ],
        scenario: {
          title: "The second voice",
          lenses: [
            "I asked for help remembering dates. Now even my preferences are being answered for me. I close my notebook because correcting someone I depend on feels risky.",
            "The relative may believe that filling every silence protects Rowan from embarrassment. Repeatedly overriding Rowan’s attempts to answer could also indicate an effort to control what gets heard.",
            "A fast intake and a single chair facing the interviewer may give the quickest speaker the floor. A companion who manages transport might also have influence beyond this room.",
            "Can Rowan choose when the relative participates without fearing consequences afterward? Ask the supervisor to arrange routine private time and check how Rowan would like help with dates.",
          ],
          scene:
            "During a fictional intake, a relative answers three times before Rowan can speak. Rowan closes their notebook. A trainee asks how to describe the interaction to a supervisor. What would you say?",
          options: [
            [
              "Describe the interruptions and ask how to check Rowan’s preference privately.",
              "This preserves the observed pattern and leaves room for Rowan’s own account.",
            ],
            [
              "Describe the notebook closing as evidence that Rowan felt intimidated.",
              "A closed notebook can have several meanings. Treating fear as established could bias the conversation.",
            ],
            [
              "Summarize the relative as helpful because they knew the answers.",
              "Accuracy tells you little about whether Rowan welcomed that help.",
            ],
          ],
          debrief:
            "Rowan lost several chances to answer. The supervisor can arrange an appropriate private check-in. A useful question is “How would you like others involved in our conversation?”",
        },
      },
      {
        title: "Can a pause give away a lie?",
        refs: [0],
        body: "A long pause can accompany searching for a word, remembering an event, thinking in another language or feeling watched. One visible action can arise from many different processes. This makes reversing the chain from a pause to a single cause risky.\n\nAldert Vrij, Maria Hartwig and Pär Anders Granhag reviewed research on nonverbal deception cues. The cues researchers found were generally faint and unreliable. Even a change from someone’s usual manner may tell you only that something changed. Let the person finish and clarify the issue that matters.",
        practice:
          "Imagine someone answering fluently about school and slowly about a medical appointment. Name two reasons for the change that involve truthful recall.",
        quiz: [
          "What can a sudden shift in eye contact establish by itself?",
          "The person’s gaze changed during the exchange.",
          "The topic caused the person to feel ashamed.",
          "The last answer deserves a lower credibility rating.",
          "Gaze has many possible causes. The observation alone cannot identify an emotion or settle truthfulness.",
        ],
        cards: [
          [
            "Why is a nonverbal cue often ambiguous?",
            "Several emotions, tasks and personal preferences can produce the same behavior.",
          ],
          [
            "What could you offer someone who pauses during a difficult question?",
            "Time to answer, a break, or a clearer version of the question if they want it.",
          ],
        ],
        scenario: {
          title: "A long silence",
          lenses: [
            "I can remember the day by picturing the bus ride. Looking away helps me bring it back. Now I’m worried a rough date will count against me.",
            "Your partner might be trying to protect the accuracy of the record. They may also notice pauses more readily after hearing that hesitant speakers are hiding something.",
            "A form that requires an exact date can turn an honest approximation into apparent inconsistency later. A translated question could add another pause before recall even begins.",
            "Does the timing change when Morgan can use a calendar or give a range? Check what precision is truly required and record uncertainty instead of filling in a guessed date.",
          ],
          scene:
            "In a practice interview, Morgan looks away and takes a long time to answer a question about dates. Your partner marks the answer as suspicious. What feedback would help?",
          options: [
            [
              "Separate the pause from accuracy and check whether the date question was clear.",
              "This addresses a possible barrier without assigning a hidden motive.",
            ],
            [
              "Estimate whether the pause was longer than Morgan’s usual pauses.",
              "A difference in timing could reflect the effort of recalling dates. It cannot settle credibility.",
            ],
            [
              "Compare Morgan’s gaze with the other participants’ gaze during that question.",
              "Differences between people add more possible explanations, including language and comfort.",
            ],
          ],
          debrief:
            "The task demands a precise memory. An interviewer could say “Take your time. An approximate date is fine if that is all you remember.” Allow uncertainty when precision is unnecessary.",
        },
      },
      {
        title: "Count the false alarms",
        refs: [1, 3],
        body: "Charles Bond and Bella DePaulo combined research on people judging truth and lies without special aids. Across the studied tasks, judges were correct about 54% of the time. That average does not tell you the chance that a particular person is lying.\n\nTry a fictional test of missing inventory. Ten of 100 boxes have missing items. A scanner flags eight of those ten and nine intact boxes. Among the 17 alerts, only eight are correct. How common a problem is before checking, its base rate, matters when interpreting an alert.",
        practice:
          "Keep the same scanner example. Count the two missed boxes and identify which number tells you how many alerts wasted a check.",
        quiz: [
          "A tool produces six accurate alerts and four false alarms. What share of its alerts were accurate?",
          "6 out of 10",
          "4 out of 10",
          "6 out of 6",
          "The denominator includes every alert, including the four false alarms.",
        ],
        cards: [
          [
            "What is a false positive?",
            "An alert when the condition being checked is absent.",
          ],
          [
            "Why can a rare condition lead to many false alarms?",
            "Even a small error rate applied to a large unaffected group can produce many alerts.",
          ],
        ],
        scenario: {
          title: "The workshop claim",
          lenses: [
            "I played someone telling the truth. An alert came up when I paused to think. I’m worried classmates will remember the flag long after they forget this was a demonstration.",
            "The presenter may sincerely think catching most staged lies proves usefulness. Selective reporting could also make a weak tool appear persuasive when the missing counts would change the conclusion.",
            "A workshop may use equal numbers of true and false stories for convenience. That artificial mix changes what a flag means compared with a setting where false stories are rare.",
            "Ask whether the raters knew which stories were staged and request the full table of results. Keep demonstrations separate from judgments about participants and explain why an alert can be mistaken.",
          ],
          scene:
            "A workshop presenter says a checklist detected 18 of 20 staged false stories. You want to evaluate whether a flag deserves confidence. What else would you ask for first?",
          options: [
            [
              "How many truthful stories were included and how many did it flag?",
              "These counts reveal how often innocent examples generated alerts.",
            ],
            [
              "How confident were the raters when they identified the 18 stories?",
              "Confidence could be interesting, but it leaves the false alarms unknown.",
            ],
            [
              "How many of the 18 detections involved the same checklist item?",
              "Item patterns cannot tell you whether truthful speakers were also flagged.",
            ],
          ],
          debrief:
            "A tool that flags everyone catches every staged lie. Ask for counts from both groups and evidence from independent settings. A classroom demonstration offers no basis for scoring a patient’s honesty.",
        },
      },
      {
        title: "Evidence that could change your mind",
        refs: [2],
        body: "Raymond Nickerson reviewed confirmation bias, the tendency to seek or interpret information in ways that favor a belief already in mind. Imagine hearing that a patient “avoids help.” You notice two missed appointments and overlook three calls asking for a different time.\n\nTest a competing idea. If transport is the barrier, attendance might improve when appointments align with a bus route. If the person has doubts about the service, they might still hesitate when transport is available. Both explanations could apply. Ask about barriers before settling on an account.",
        practice:
          "For the claim “This student dislikes group work,” think of one observation that would weaken it and one question that leaves the answer open.",
        quiz: [
          "Which step best tests a favored explanation?",
          "Specify an observation that would lower your confidence.",
          "Find another example that resembles the first incident.",
          "Ask someone who already agrees to rate your confidence.",
          "A useful hypothesis risks being revised when new evidence arrives.",
        ],
        cards: [
          [
            "What is confirmation bias?",
            "Seeking or reading evidence in a way that favors existing expectations.",
          ],
          [
            "A person misses two calls but replies by text. What alternative to disengagement fits?",
            "The timing, accessibility or communication channel may be a barrier.",
          ],
        ],
        scenario: {
          title: "The missing replies",
          lenses: [
            "I came to tutoring and thought we had agreed on next week. I stopped using that account months ago. I feel embarrassed to ask what I missed.",
            "The coordinator might reasonably need a head count. Interpreting a technical failure as deliberate disrespect could lead them to overlook Jae’s attempts to participate in other ways.",
            "An address change might update one directory while the reminder system keeps an older copy. A household member may still have access to that account, creating a privacy concern.",
            "Was the reminder actually delivered to an account Jae still controls? Confirm a preferred private channel directly, correct the outdated entry and offer a way to catch up without penalty.",
          ],
          scene:
            "A tutoring coordinator thinks Jae is ignoring the team. All reminders went to an old email address and Jae attended the last in-person session. Which interpretation deserves a check?",
          options: [
            [
              "Jae may have missed the reminders. Confirm the preferred contact method.",
              "The outdated address gives a specific alternative that can be checked.",
            ],
            [
              "Jae dislikes email. Switch to calls without checking their preference.",
              "The address offers little evidence about Jae’s preferred medium.",
            ],
            [
              "Jae is engaged because they came once. Treat the missed messages as resolved.",
              "One attendance record leaves the communication problem unresolved.",
            ],
          ],
          debrief:
            "A failed channel can look like a lack of interest. “Which contact method works for you?” tests a practical assumption without requiring Jae to defend a motive.",
        },
      },
    ],
  },
  {
    title: "Inside the Dark Triad",
    aim: "Compare three personality dimensions and explain the limits of using group research to judge a person.",
    sources: [
      {
        name: "Paulhus & Williams · 2002 · The Dark Triad of Personality",
        url: "https://doi.org/10.1016/S0092-6566(02)00505-6",
        note: "A foundational comparison of three personality traits in a nonclinical sample.",
      },
      {
        name: "Muris et al. · 2017 · The Malevolent Side of Human Nature",
        url: "https://doi.org/10.1177/1745691616666070",
        note: "This meta-analysis examines overlap between trait measures and limitations of single-time self-reports.",
      },
      {
        name: "Jones & Paulhus · 2014 · Introducing the Short Dark Triad (SD3)",
        url: "https://doi.org/10.1177/1073191113514105",
        note: "Describes the development and validation of a brief personality research instrument.",
      },
      {
        name: "Back et al. · 2013 · Narcissistic Admiration and Rivalry",
        url: "https://doi.org/10.1037/a0034431",
        note: "Presents two distinct ways people may pursue or defend a grand view of themselves.",
      },
    ],
    lessons: [
      {
        title: "Three dimensions, overlapping evidence",
        refs: [0, 1],
        body: "Delroy Paulhus and Kevin Williams compared three personality dimensions. Machiavellianism includes cynical beliefs and willingness to exploit. Grandiose narcissistic traits involve an inflated self-image and desire for recognition. Psychopathic traits in this research include callousness and a tendency toward impulsive behavior. Measures differ in the weight they give each feature.\n\nA review by Peter Muris and colleagues found substantial overlap across these dimensions. A behavior such as taking credit for others’ work could fit several explanations. A trait score describes a tendency on a scale. It cannot establish a personality disorder, a person’s motives or whether they pose a danger.",
        practice:
          "Picture three sliders that can move independently. Explain how a person could seek applause while caring deeply about whether teammates receive credit.",
        quiz: [
          "What does overlap between two trait scales mean?",
          "People scoring higher on one often score higher on the other.",
          "Each item on one scale measures the same idea as its counterpart.",
          "A high score on either scale confirms a shared diagnosis.",
          "A correlation describes a pattern across people. The measures may share some features and differ on others.",
        ],
        cards: [
          [
            "Which dimensions make up the Dark Triad in personality research?",
            "Machiavellianism, narcissism and psychopathy as measured traits.",
          ],
          [
            "Can a single act of taking credit identify one Dark Triad trait?",
            "No. Several motives can lead to the same act. Address the credit dispute on its own evidence.",
          ],
        ],
        scenario: {
          title: "Who wrote the report?",
          lenses: [
            "I drafted two sections, but the cover only lists the team lead. If I push for credit, I’m afraid the person assigning next month’s tasks will stop including me.",
            "The leader may have mistaken a form’s contact field for its author list. A pattern of claiming shared work, especially after requests for correction, would raise a different concern.",
            "One member may have exclusive upload permissions. If the system shows only the uploader’s name, even a careful reviewer could miss contributions made in another document.",
            "Compare the submitted cover with the platform’s automatic display and the group’s agreed credits. Give contributors a private route to request correction and check that future task access remains fair.",
          ],
          scene:
            "A group leader submits a project under one name, leaving two contributors off the cover. A classmate wants to identify the leader’s personality type. What would be most useful?",
          options: [
            [
              "Check the contribution record and ask for a correction if credits are missing.",
              "This uses verifiable facts and addresses the concrete loss of credit.",
            ],
            [
              "Compare the leader’s conduct with examples of the three traits.",
              "One disputed act offers little power to distinguish among explanations.",
            ],
            [
              "Wait for another submission so a pattern can be established before speaking.",
              "The current credit issue deserves attention even if it never recurs.",
            ],
          ],
          debrief:
            "Attribution can be corrected without settling motive. “We have three names in the draft history. Can we check the credit requirements together?” preserves the opportunity for repair.",
        },
      },
      {
        title: "Cynicism, callousness and impulse",
        refs: [0, 1, 2],
        body: "A cynical belief might sound like “People usually act only for themselves.” Callousness concerns limited regard for another person’s distress. Impulsivity involves acting with little consideration of consequences. A belief, an emotional response and a pattern of action are different kinds of evidence.\n\nResearch measures of Machiavellianism often emphasize cynical, self-serving strategies. Measures of psychopathic traits commonly include callousness and disinhibition, or difficulty holding back impulses. Both can include exploiting others. A person who struggles with impulse control may still care deeply about others. Neither a rushed choice nor distrust alone warrants a character judgment.",
        practice:
          "Distinguish a belief about how people act from a decision that harms someone. Could a person hold a cynical belief yet choose to be fair?",
        quiz: [
          "Which example most directly expresses a cynical belief?",
          "“Most favors come with hidden conditions.”",
          "“I agreed before considering the deadline.”",
          "“I saw their distress and felt little concern.”",
          "A belief that favors carry hidden conditions is a general expectation about motives. The other statements describe a decision and an emotional response.",
        ],
        cards: [
          [
            "How do impulsivity and callousness differ?",
            "One concerns acting without enough forethought. The other concerns limited regard for another person’s distress.",
          ],
          [
            "Why might a cautious patient distrust a service without being exploitative?",
            "Past experiences or uncertainty can make caution understandable. Distrust alone tells us little about willingness to exploit.",
          ],
        ],
        scenario: {
          title: "The unread form",
          lenses: [
            "I once signed something I couldn’t explain afterward. Reading every page gives me time to work out what I’m agreeing to without having to admit how confused I feel.",
            "The trainee may hear a broad accusation and feel protective of the organization. Treating Alex’s caution as a personal flaw could discourage other patients from asking reasonable questions.",
            "Small print, limited time and uncertainty about which items are optional can make signing feel compulsory. A previous experience of inaccessible language may matter more than the current form’s wording.",
            "Which parts concern Alex, and is there enough time or language support to consider them? Ask the supervising clinician to clarify choices and consequences in an accessible format before seeking agreement.",
          ],
          scene:
            "Alex says, “Organizations usually hide something in these forms,” and asks to read every page before signing. A trainee describes this as a personality warning sign. What is a better response?",
          options: [
            [
              "Respect the request for time and ask which terms need clarification.",
              "The immediate need is a chance to review the information freely.",
            ],
            [
              "Start by exploring how often Alex assumes other people are dishonest.",
              "A broad inquiry into character could displace the concrete question about the form.",
            ],
            [
              "Reassure Alex that the service has a good reputation and continue the visit.",
              "General reassurance leaves the requested review unresolved.",
            ],
          ],
          debrief:
            "A person can question a form for good reasons. In a supervised setting, try “Take the time you need. I can ask the supervising clinician to explain any unclear sections.”",
        },
      },
      {
        title: "Seeking admiration and defending status",
        refs: [3, 1],
        body: "Mitja Back and colleagues proposed two routes in grandiose narcissism. Admiration involves promoting an exceptional image of oneself. Rivalry involves defending a sense of superiority by devaluing others. The same person may show both tendencies, and the two can have different social consequences.\n\nA presenter may enjoy describing an accomplishment, then respond to criticism by belittling a colleague’s skills. The second response may impede discussion of the error. Confidence, pride and disagreement also occur in healthy relationships. Look at repeated conduct and its consequences before drawing even tentative conclusions about a trait.",
        practice:
          "Compare “I’m proud of my result” with “Anyone who criticizes my result is incompetent.” Which statement redirects attention away from the work?",
        quiz: [
          "In the admiration and rivalry model, which response most closely illustrates rivalry?",
          "Dismissing a peer as inferior after they receive praise.",
          "Showcasing a personal achievement to attract attention.",
          "Asking a mentor which part of the work needs improvement.",
          "Devaluing someone else to defend relative status is central to rivalry.",
        ],
        cards: [
          [
            "What distinguishes admiration from rivalry in Back’s model?",
            "Admiration emphasizes promoting one’s own special qualities. Rivalry emphasizes defending superiority by putting others down.",
          ],
          [
            "A confident speaker enjoys applause. Can you infer a personality disorder?",
            "No. Enjoying recognition is common and reveals little about enduring impairment or clinical criteria.",
          ],
        ],
        scenario: {
          title: "Feedback at the whiteboard",
          lenses: [
            "I pointed out the arithmetic because the rest of the example depends on it. After that comment about my teaching, I’m weighing whether it’s safe to raise another concern.",
            "The presenter might be reacting defensively to embarrassment. If similar remarks consistently target less senior colleagues, the pattern could be discouraging challenges regardless of their accuracy.",
            "People may depend on the presenter for references or grading. When a public correction carries a professional cost, silence from the rest of the room offers weak evidence of agreement.",
            "Are corrections from senior and junior speakers examined in the same way? Recalculate the disputed step openly, reaffirm that anyone may question it and check privately how the assistant experienced the exchange.",
          ],
          scene:
            "A teaching assistant points out a calculation error. The presenter replies, “You only teach beginners.” The group turns to you as discussion leader. How could you respond?",
          options: [
            [
              "Ask everyone to leave credentials aside and examine the calculation together.",
              "This sets a respectful boundary and returns the group to evidence.",
            ],
            [
              "Invite both speakers to explain their qualifications before continuing.",
              "This keeps the group focused on rank while the calculation goes unchecked.",
            ],
            [
              "Praise the presentation and postpone discussion of the calculation.",
              "This may reduce immediate tension while leaving the error and dismissal unaddressed.",
            ],
          ],
          debrief:
            "The remark shifted discussion from evidence to status. You can redirect without guessing why. “Let’s check the numbers together. Everyone should be able to flag a possible error.”",
        },
      },
      {
        title: "What a personality scale can tell you",
        refs: [2, 1],
        body: "Daniel Jones and Delroy Paulhus developed a 27-item Short Dark Triad questionnaire for research. They examined whether items grouped as expected, compared scores with longer measures and checked agreement with people who knew participants. Each check answers a different question about measurement.\n\nA scale may produce consistent scores yet capture a narrower idea than its name suggests. Self-reports also depend on interpretation and willingness to disclose. Much research measures traits and outcomes at one time. If a score and a conflict history are related, their timing and possible shared causes still need investigation.",
        practice:
          "Imagine a highly consistent questionnaire that only asks about public speaking. What might it measure well, and why would it be weak evidence about empathy?",
        quiz: [
          "What would most directly improve evidence about whether a trait precedes an outcome?",
          "Measure the trait first and follow outcomes over time.",
          "Add more participants to the same one-day survey.",
          "Repeat similar questions within the same survey.",
          "Following people over time helps establish order. Other explanations for the association may remain.",
        ],
        cards: [
          [
            "What is the difference between reliability and validity?",
            "Reliability concerns consistency. Validity concerns evidence for the interpretation and intended use of a score.",
          ],
          [
            "Why compare self-reports with an independent observer’s account?",
            "Agreement can strengthen evidence across perspectives, while disagreement may reveal context, bias or different experiences.",
          ],
        ],
        scenario: {
          title: "A quiz result in a study group",
          lenses: [
            "I’m exhausted from losing sleep. A label makes the problem feel easier to explain, especially when I worry people will dismiss me for complaining about noise.",
            "The roommate might think quiet hours begin later on weekends. Repeated disruptions after a clear agreement could also point to disregard for the other person’s needs. The quiz cannot distinguish these possibilities.",
            "Thin walls, shift schedules or limited private space can turn ordinary calls into a repeated disruption. Publicly circulating a personality label can create a separate privacy problem.",
            "Did both people understand the same hours and possible exceptions? Review the agreement, suggest a practical alternative for calls and offer a neutral mediator if direct discussion feels unsafe or ineffective.",
          ],
          scene:
            "A friend brings a screenshot from an online quiz claiming their roommate has a personality disorder. They also mention repeated violations of an agreed quiet period. What would you suggest?",
          options: [
            [
              "Set the quiz aside and discuss the repeated behavior and its impact.",
              "An agreement and its consequences provide a concrete basis for a boundary conversation.",
            ],
            [
              "Find a longer personality quiz and compare the two scores before discussing it.",
              "A longer quiz cannot turn an informal third-party judgment into a clinical assessment.",
            ],
            [
              "Ask other roommates to vote on whether the quiz description fits.",
              "Group agreement could reinforce a label while overlooking the quiet-hours problem.",
            ],
          ],
          debrief:
            "The score cannot settle a diagnosis. A practical opening is “The late calls have interrupted my sleep three times this week. Can we revisit our quiet-hours agreement?”",
        },
      },
    ],
  },
  {
    title: "Empathy, cruelty and accountability",
    aim: "Distinguish understanding, caring and action when responding to harm.",
    sources: [
      {
        name: "Davis · 1983 · Measuring Individual Differences in Empathy",
        url: "https://doi.org/10.1037/0022-3514.44.1.113",
        note: "Separates several dimensions of empathy, including perspective taking, empathic concern and personal distress.",
      },
      {
        name: "Buckels, Jones & Paulhus · 2013 · Behavioral Confirmation of Everyday Sadism",
        url: "https://doi.org/10.1177/0956797613490749",
        note: "Two laboratory studies examined associations between trait measures and choices involving apparent harm.",
      },
      {
        name: "Bandura et al. · 1996 · Mechanisms of Moral Disengagement in the Exercise of Moral Agency",
        url: "https://doi.org/10.1037/0022-3514.71.2.364",
        note: "Describes ways people can justify harm or distance themselves from responsibility for it.",
      },
      {
        name: "Kaufman et al. · 2019 · The Light vs. Dark Triad of Personality",
        url: "https://doi.org/10.3389/fpsyg.2019.00467",
        note: "An exploratory research program on humane orientations and their relationship to measures of darker traits.",
      },
    ],
    lessons: [
      {
        title: "Understanding, caring and feeling overwhelmed",
        refs: [0],
        body: "Mark Davis studied empathy as several related capacities. Perspective taking means trying to understand another person’s point of view. Empathic concern includes feelings of care for them. Personal distress is your own discomfort in response to their difficulty. These can vary independently.\n\nYou might grasp why someone feels embarrassed while staying calm yourself. Or you might become so uncomfortable that you rush to reassure them before they finish. Emotional intensity alone tells you little about the accuracy of your understanding. A tentative reflection invites correction and lets the speaker decide what matters.",
        practice:
          "Picture a classmate disappointed by a grade. Compare imagining their perspective, feeling concern and noticing your own urge to change the subject.",
        quiz: [
          "A listener feels anxious and wants to escape a difficult conversation. Which dimension is most directly illustrated?",
          "Personal distress",
          "Perspective taking",
          "Empathic concern",
          "The example describes the listener’s discomfort. Their understanding and concern remain open questions.",
        ],
        cards: [
          [
            "What does perspective taking involve?",
            "Attempting to understand someone else’s viewpoint while remaining open to correction.",
          ],
          [
            "A listener feels calm while offering thoughtful support. What can you infer about their care?",
            "Calmness alone cannot measure concern. Ask whether their response respects the speaker’s needs.",
          ],
        ],
        scenario: {
          title: "Too quick to reassure",
          lenses: [
            "I’m trying to explain why the last appointment upset me. When someone tells me it will all work out, I feel pressure to sound better so they can relax.",
            "A listener may genuinely want to offer hope. The urge to reassure can also make it easier for them to avoid hearing feedback about care or sitting with uncertainty.",
            "A short appointment and pressure to end on a positive note can make distress seem like an unfinished task. Blake may have had to repeat this account to several different people.",
            "Whose discomfort would reassurance ease right now? Allow a pause, ask what Blake wants understood and check your summary with them before offering suggestions or involving a supervisor.",
          ],
          scene:
            "In a training interview, Blake says, “I’m tired of people assuming they know how I feel.” You notice an urge to promise things will improve. Which reply would make more room for Blake?",
          options: [
            [
              "“I may have missed something. What would you like me to understand?”",
              "This lets Blake choose what to share and correct a mistaken impression.",
            ],
            [
              "“I’ve had that feeling too. Would an example from my life help?”",
              "An example might help later, but it moves attention to the listener before Blake has been heard.",
            ],
            [
              "“It sounds like you need some encouragement about how things will turn out.”",
              "This guesses what Blake needs immediately after they objected to assumptions.",
            ],
          ],
          debrief:
            "The clue is Blake’s objection to assumptions. Pause, listen and check your interpretation. If your own distress keeps interfering with listening, discuss that reaction in supervision.",
        },
      },
      {
        title: "What everyday sadism research measures",
        refs: [1],
        body: "In personality research, everyday sadism refers to a tendency to find enjoyment in another’s suffering. The proposed reward is the suffering itself. Other harmful acts may serve different purposes, such as gaining social approval or retaliating after a dispute. Real motives can be mixed or unknown.\n\nErin Buckels and colleagues compared questionnaire scores with choices in laboratory tasks involving apparent cruelty. Such studies can test whether scores relate to behavior under specific conditions. They cannot reveal why one person laughed during a painful moment. You can respond to harm without proving that anyone enjoyed it.",
        practice:
          "Compare laughing from discomfort with laughing because someone else is upset. Identify what an observer could know immediately and what would remain uncertain.",
        quiz: [
          "Which feature is central to the research concept of everyday sadism?",
          "Experiencing another person’s suffering as rewarding.",
          "Failing to notice that another person feels upset.",
          "Breaking a rule in pursuit of an unrelated reward.",
          "The proposed enjoyment of suffering distinguishes this concept from inattention or pursuit of some other benefit.",
        ],
        cards: [
          [
            "Why compare questionnaire scores with behavior in a study?",
            "To test whether scores relate to a separate observation under the conditions studied.",
          ],
          [
            "What can you act on if the motive behind a cruel joke is unknown?",
            "The behavior and its impact. You can interrupt the joke and support the affected person.",
          ],
        ],
        scenario: {
          title: "Laughter during role-play",
          lenses: [
            "I agreed to learn in front of the group. Once they copied my mistake I stopped thinking about the exercise and started wondering whether anyone would back me up.",
            "Some students might laugh from tension or because others are laughing. Continuing the imitation after a clear request to stop would make disregard for the boundary a more pressing concern.",
            "If the volunteer’s participation affects their grade, even a friendly invitation to keep going may feel compulsory. A public vote could expose them to more embarrassment.",
            "Can the volunteer pause without losing credit or standing? Stop the imitation immediately, confirm the available alternatives privately and check whether similar behavior has affected other participants.",
          ],
          scene:
            "A volunteer stumbles during a training exercise. Several students laugh, one repeats the mistake as a joke and the volunteer asks them to stop. What should the facilitator prioritize?",
          options: [
            [
              "Stop the imitation and offer the volunteer a choice about continuing.",
              "This respects the expressed boundary and reduces further exposure.",
            ],
            [
              "Ask the group to decide whether the laughter was nervous or deliberate.",
              "A public debate delays stopping the behavior and may increase embarrassment.",
            ],
            [
              "Finish the round before revisiting the group’s expectations about humor.",
              "Deferring the response leaves the volunteer’s immediate request unanswered.",
            ],
          ],
          debrief:
            "The volunteer’s request provides enough information to act. “Let’s stop the imitation. We can pause here.” Check in privately about participation and review expectations with the group.",
        },
      },
      {
        title: "How responsibility disappears in a group",
        refs: [2],
        body: "Albert Bandura and colleagues studied moral disengagement, ways people can set aside their usual standards while still seeing themselves as decent. Calling a humiliating task “a tradition” can soften its apparent meaning. Saying “everyone agreed” can spread responsibility so thinly that nobody feels personally accountable.\n\nThese explanations can coexist. Listen for what disappears from the story. Who made the decision? Who was affected? What happened afterward? Describing the sequence in ordinary language can bring the effects back into view. A justification is a clue to examine rather than proof about a person’s character.",
        practice:
          "Consider “Nobody objected, so it was fine.” Think of one reason a person with less authority might remain silent. What would you still need to learn?",
        quiz: [
          "Which phrase most clearly spreads responsibility across a group?",
          "“There were ten of us, so my part hardly counted.”",
          "“I was following the director’s instructions.”",
          "“It was a harmless ritual to build team spirit.”",
          "Sharing blame across many participants is diffusion of responsibility. Invoking authority shifts responsibility, while calling a ritual harmless minimizes impact.",
        ],
        cards: [
          [
            "How does displacement of responsibility differ from diffusion?",
            "Displacement shifts responsibility to an authority. Diffusion spreads it across a group.",
          ],
          [
            "What can be obscured by calling humiliation “team building”?",
            "The actual conduct, the person’s experience and whether anyone had a meaningful choice.",
          ],
        ],
        scenario: {
          title: "Everyone saw the message",
          lenses: [
            "I saw people reacting to the joke, but I couldn’t tell who supported me. I stopped sending voice messages because now I’m listening for every mistake in my pronunciation.",
            "A silent classmate might be unsure how to help or afraid of becoming a target. Some members might also support the mockery. Silence alone gives little evidence of individual motives.",
            "Reaction counts make laughter visible while private support remains unseen. Unclear moderation roles and an audience of twenty people can leave each observer expecting someone else to take responsibility.",
            "Did anyone actually contact a moderator, and has the thread stopped? Assign one responsible adult to follow through and offer the learner private support without making them explain their accent to the group.",
          ],
          scene:
            "A class chat mocks a learner’s accent. Members later say that any of the other twenty people could have asked for it to stop. What would most directly address the gap in responsibility?",
          options: [
            [
              "Ask a named moderator to stop the thread and arrange a private check-in.",
              "A specific role and follow-up make responsibility visible and limit further harm.",
            ],
            [
              "Remind the whole group that everyone shares responsibility for kindness.",
              "A shared principle is useful, but action may still be left to someone else.",
            ],
            [
              "Let the class vote on whether the original joke was meant unkindly.",
              "A majority vote cannot settle the affected learner’s experience or intent.",
            ],
          ],
          debrief:
            "The group assumed someone else would act. A concrete request might be “Could you close this thread now and let me know when it’s done?” Follow the relevant reporting process and avoid recirculating the message.",
        },
      },
      {
        title: "A positive model of respect",
        refs: [3, 0],
        body: "Scott Barry Kaufman and colleagues explored a “Light Triad” of orientations toward others. These include valuing human dignity, seeing people as having purposes of their own and believing in human goodness. Research on positive qualities asks what people actively bring to relationships. A low score on a scale of darker traits cannot answer all of that.\n\nConsider someone who volunteers enthusiastically but takes over decisions. Good intentions can coexist with a loss of choice for the recipient. Respect becomes observable when a helper checks preferences, accepts a refusal and adapts the offer. Trust can coexist with sensible boundaries.",
        practice:
          "Imagine offering a friend help with homework. Think of a version that makes declining easy and another that quietly assumes agreement.",
        quiz: [
          "Which action best shows respect for another person’s own goals?",
          "Asking what outcome matters to them before proposing help.",
          "Choosing the outcome likely to win the most praise from others.",
          "Repeating a helpful plan that worked for someone in a similar situation.",
          "Checking the person’s goals makes space for priorities the helper may not have predicted.",
        ],
        cards: [
          [
            "Why study positive qualities separately from low levels of harmful traits?",
            "The absence of a harmful tendency leaves open which helpful behaviors a person actively practices.",
          ],
          [
            "How can an offer of help preserve choice?",
            "Ask permission, clarify what help is wanted and accept a refusal without pressure.",
          ],
        ],
        scenario: {
          title: "The unfinished checklist",
          lenses: [
            "I want to pause because the questions are getting harder to sit with. I don’t want to disappoint the student who prepared them, so even one more request feels difficult to refuse.",
            "The student may want Noor to leave feeling successful. Concern about completing a training requirement could also lead them to put their own assessment ahead of Noor’s choice.",
            "A checklist with boxes only for completed items can make a respectful stop look like failure. A learner may assume the supervisor values a full form over a well-handled refusal.",
            "Does the assessment reward recognizing a withdrawal of permission? Honor the stop immediately, confirm there is no penalty for declining the optional exercise and debrief the student separately.",
          ],
          scene:
            "In a supervised practice session, Noor wants to stop an optional exercise halfway through. A student worries that leaving it unfinished will waste the preparation. What would respect Noor’s priorities?",
          options: [
            [
              "Pause the exercise and offer to discuss alternatives if Noor wants them.",
              "This makes the choice to stop effective while leaving other options open.",
            ],
            [
              "Ask Noor to explain the decision before putting the materials away.",
              "Requiring an explanation can make refusal feel conditional.",
            ],
            [
              "Offer an easier final item so Noor can finish on a successful note.",
              "An easier item still assumes that finishing is Noor’s goal.",
            ],
          ],
          debrief:
            "The exercise is optional and Noor has asked to stop. “We can finish here. Would you like to talk about anything else?” A supervisor can help the learner reflect on whose sense of success drove the urge to continue.",
        },
      },
    ],
  },
];
