const content = {
    scenes: {
        "scene_1": {
            bg: "assets/Therapy Room.jpeg",
            sequence: [
                { type: "text", char: "DANIEL (V.O.)", text: "The thing is I knew it wasn't going to feel the way I thought it would. I'd read enough to know that. I told myself I knew that." },
                { type: "text", char: "DANIEL (V.O.)", text: "And then I got there and it didn't feel the way I thought it would. And knowing didn't help at all." },
                { type: "text", char: "NARRATIVE", text: "Fade in. A therapy room. Small, considered. Two chairs angled toward each other. A plant that is genuinely alive." },
                { type: "text", char: "DANIEL", text: "I thought getting the promotion would — I don't know. Settle something." },
                { type: "text", char: "MAYA", text: "What did you want it to settle?" },
                { type: "text", char: "DANIEL", text: "I'm not sure I knew. I think I just assumed it would. That there was something on the other side of it. Some version of me that felt like I'd arrived." },
                { type: "text", char: "NARRATIVE", text: "Maya writes something. The pen moves. We don't see what." },
                { type: "text", char: "DANIEL", text: "Is that — is that a common thing?" },
                { type: "text", char: "MAYA", text: "What would it mean to you if it was common?" },
                { type: "text", char: "DANIEL", text: "I don't know. Maybe that I'm not broken. Maybe that there's just — a next thing. And I find it and I get there and eventually one of them sticks." },
                { type: "text", char: "NARRATIVE", text: "Beat. Something in the room shifts slightly." },
                { type: "text", char: "DANIEL", text: "That's not — that doesn't sound right either, does it." },
                { type: "text", char: "MAYA", text: "What doesn't sound right about it?" },
                { type: "text", char: "DANIEL", text: "It's the same logic that got me here. Just pointed further forward. (He looks at his hands. Maya looks at him.)" },
                {
                    type: "choice",
                    prompt: "Daniel asks: 'Do you think people can actually change what they want, or do they just get better at chasing it?'",
                    options: [
                        { text: "\"Some people do find that external markers eventually align with internal satisfaction. It's not impossible.\"", score: 0 },
                        { text: "\"That's a question worth sitting with.\" (She writes something. Moves on.)", score: 1 },
                        { text: "\"I think the wanting itself is worth looking at. Not what you want — why wanting something feels like the only way to know you're alive.\"", score: 2 }
                    ]
                },
                { type: "text", char: "DANIEL", text: "Same time next week?" },
                { type: "text", char: "MAYA", text: "Same time." },
                { type: "text", char: "NARRATIVE", text: "He leaves. Maya sits for a moment in the empty room. She looks at the notepad. We don't see what she wrote." },
                { type: "action", nextScene: "scene_1_apartment" }
            ]
        },
        "scene_1_apartment": {
            bg: "assets/Maya's Appartment.jpeg",
            sequence: [
                { type: "text", char: "NARRATIVE", text: "6:47am. Earlier that morning. Maya's apartment. A plant on the windowsill that is almost dead. Maya stands at the kitchen counter making coffee." },
                { type: "text", char: "MAYA (V.O.)", text: "I became a therapist because I was already doing it. That's the honest answer. The one I don't give in interviews. People found me." },
                { type: "text", char: "MAYA (V.O.)", text: "At some point I thought — if I'm going to carry this much of other people's interiors, I should at least know what I'm doing with it." },
                { type: "text", char: "NARRATIVE", text: "She picks up her bag. At the door she pauses briefly. A habit. She goes outside. Cut to black." },
                { type: "action", nextScene: "scene_2" }
            ]
        },
        "scene_2": {
            bg: "assets/Therapy Room.jpeg",
            sequence: [
                { type: "text", char: "NARRATIVE", text: "The therapy room. SARA, 31. She is sharp, funny, and slightly too good at describing herself from the outside." },
                { type: "text", char: "SARA", text: "I know what it is. I know the algorithm isn't a verdict. I know the number doesn't mean anything real." },
                { type: "text", char: "MAYA", text: "But?" },
                { type: "text", char: "SARA", text: "But I check anyway. Constantly. And every time the number is flat or lower, there's this — drop. Like something didn't happen that was supposed to." },
                { type: "text", char: "MAYA", text: "What was supposed to happen?" },
                { type: "text", char: "SARA", text: "I want someone to say — yes. That counted. You made that and it was real and it counted." },
                { type: "text", char: "MAYA", text: "And when the number goes up?" },
                { type: "text", char: "SARA", text: "It counts for about twenty minutes. Then I need the next one." },
                { type: "text", char: "SARA", text: "I used to make things just for myself. I genuinely can't remember when that stopped feeling like enough." },
                { type: "text", char: "MAYA", text: "What do you think the response gives you?" },
                { type: "text", char: "SARA", text: "Proof. That I exist. That the thing exists. I know how that sounds." },
                { type: "text", char: "MAYA", text: "How does it sound?" },
                { type: "text", char: "SARA", text: "Like I've outsourced my sense of reality to strangers on the internet. (She laughs. It's not entirely a joke.)" },
                {
                    type: "choice",
                    prompt: "Sara says: 'Is there something wrong with wanting people to see your work? Or is that just — how it works now?'",
                    options: [
                        { text: "\"Wanting recognition is a completely natural response to putting work into the world. The challenge is managing the anxiety around it.\"", score: 0 },
                        { text: "\"That's something we can explore over the coming sessions.\"", score: 1 },
                        { text: "\"I think there's a difference between wanting to be seen and needing to be counted. One is human. The other is a system that's learned to feel like a need.\"", score: 2 }
                    ]
                },
                { type: "text", char: "NARRATIVE", text: "Session ends. Sara leaves. Maya sits for a moment. She opens her laptop. Session notes. She types. Stops." },
                { type: "text", char: "NARRATIVE", text: "Opens a different tab. Her own professional profile. Reads her own bio the way Sara described reading the numbers — looking for something that isn't there." },
                { type: "text", char: "NARRATIVE", text: "She closes the tab. Goes back to the notes. The cursor blinks." },
                { type: "action", nextScene: "scene_3" }
            ]
        },
        "scene_3": {
            bg: "assets/Therapy Room.jpeg",
            sequence: [
                { type: "text", char: "NARRATIVE", text: "The therapy room. ROHAN, 38. He has the particular quality of someone who has done a lot of internal work and knows it isn't finished." },
                { type: "text", char: "ROHAN", text: "I want to be upfront — I've done this before. Therapy. I'm not starting from zero. I know what I'm supposed to say." },
                { type: "text", char: "MAYA", text: "What are you supposed to say?" },
                { type: "text", char: "ROHAN", text: "(slight smile) That I left my career because it wasn't fulfilling. That I wanted more meaning. That I'm at peace with the decision." },
                { type: "text", char: "MAYA", text: "Are you?" },
                { type: "text", char: "ROHAN", text: "I am at peace with the decision. I'm not at peace with having to explain it to everyone forever." },
                { type: "text", char: "ROHAN", text: "I was good at what I did. That was the problem. Being good at something is a very effective way of not asking whether you want it." },
                { type: "text", char: "MAYA", text: "When did you notice?" },
                { type: "text", char: "ROHAN", text: "I got a significant promotion. Sat in my car afterwards and thought — is that it. And I didn't have an answer, which was the answer." },
                { type: "text", char: "NARRATIVE", text: "Maya writes: Competence as trap. She underlines it. Looks at it." },
                { type: "text", char: "ROHAN", text: "The thing I wasn't prepared for is that leaving doesn't end the comparison. I thought I was opting out of the whole system." },
                { type: "text", char: "ROHAN", text: "But I find myself tracking what my former colleagues are doing. I feel relief when someone struggles. I feel threatened when someone I respect makes the same choice I did and does it more visibly." },
                { type: "text", char: "MAYA", text: "More visibly?" },
                { type: "text", char: "ROHAN", text: "He wrote about it. Got attention for it. And I thought — I did that first. Which is insane. I left capitalism and immediately started competing at leaving capitalism." },
                {
                    type: "choice",
                    prompt: "Maya responds to Rohan's insight about competing at opting out:",
                    options: [
                        { text: "\"It's very common to carry competitive frameworks into new environments. The instinct doesn't disappear — it finds new objects.\"", score: 0 },
                        { text: "\"That's a significant piece of self-awareness.\"", score: 1 },
                        { text: "\"I think the system is designed to be inescapable at the level of instinct. You can change what you're competing over but the comparison mechanism stays running unless you look directly at it.\"", score: 2 }
                    ]
                },
                { type: "text", char: "NARRATIVE", text: "Session ends. Rohan leaves. Maya stays in the room for a moment. She looks at what she wrote: 'Competence as trap'. She puts her pen down without adding anything." },
                { type: "action", nextScene: "scene_4" }
            ]
        },
        "scene_4": {
            bg: "assets/Therapy Room.jpeg",
            sequence: [
                { type: "text", char: "NARRATIVE", text: "Daniel, third session. He is slightly more relaxed. He has been thinking between sessions." },
                { type: "text", char: "DANIEL", text: "I stopped knowing what I actually wanted somewhere around 27. Everything after that has been about not falling behind." },
                { type: "text", char: "MAYA", text: "Behind what?" },
                { type: "text", char: "DANIEL", text: "I genuinely can't name it. Behind who? There's just this sense that other people know something I don't. That there's a correct sequence and I've already missed a step." },
                { type: "text", char: "MAYA", text: "What happens when you catch up?" },
                { type: "text", char: "DANIEL", text: "The step moves. The goalpost just — extends. I can explain the mechanism to you right now if you want. It doesn't help." },
                { type: "text", char: "DANIEL", text: "My friend got funding for his company last month. We came up together... And I scrolled through his announcement and I felt — like a clock I wasn't aware of had gotten louder." },
                { type: "text", char: "MAYA", text: "What does the clock mean to you?" },
                { type: "text", char: "DANIEL", text: "That time is passing and I don't have enough to show for it. Which is insane because I have a good job and I'm genuinely good at it. But good isn't — good doesn't feel like anything." },
                {
                    type: "choice",
                    prompt: "Daniel says: 'I think I've confused being seen with mattering. Like if enough people know what I've done, it will mean something. But it doesn't work that way, does it.'",
                    options: [
                        { text: "\"Recognition can be a meaningful part of how we understand our own value. The goal might be to build a healthier relationship with external validation rather than eliminate it.\"", score: 0 },
                        { text: "(She writes something and says) \"Let's stay with that for a moment.\"", score: 1 },
                        { text: "\"I think the question isn't whether being seen matters. It's whether you've handed the question of mattering to something that was never designed to answer it.\"", score: 2 }
                    ]
                },
                { type: "text", char: "NARRATIVE", text: "Session ends. Daniel leaves." },
                { type: "action", nextScene: "scene_4_garage" }
            ]
        },
        "scene_4_garage": {
            bg: "assets/Parking Garage.jpeg",
            sequence: [
                { type: "text", char: "NARRATIVE", text: "Maya in her car in the parking garage. Engine off. Just Maya and a silence she has made." },
                { type: "text", char: "NARRATIVE", text: "Her hands on the wheel even though she isn't driving. She knows the mechanism. She has explained it three times this week." },
                { type: "text", char: "NARRATIVE", text: "Her phone. She opens it. Looks at it. Puts it face down on the passenger seat." },
                {
                    type: "choice",
                    prompt: "What does Maya do in the parking garage?",
                    options: [
                        { text: "She opens her phone again. Checks her professional profile. Reads her own bio. Puts the phone down. Starts the engine. Goes home.", score: 0 },
                        { text: "She sits until the light in the garage changes. Then she starts the engine and leaves. Doesn't examine why she stayed.", score: 1 },
                        { text: "She sits for a long time. She doesn't pick up the phone again. She just sits with the fact that she understood everything her clients said today and none of it protected her.", score: 2 }
                    ]
                },
                { type: "action", nextScene: "scene_5" }
            ]
        },
        "scene_5": {
            bg: "assets/Therapy Room.jpeg",
            sequence: [
                { type: "text", char: "NARRATIVE", text: "Sara, third session. The work is deepening. She is beginning to trust the room." },
                { type: "text", char: "SARA", text: "I went to an event last week. My work was in it — something I made. And I spent the whole night watching other people's reactions instead of having my own." },
                { type: "text", char: "MAYA", text: "What would having your own reaction have looked like?" },
                { type: "text", char: "SARA", text: "I don't know. I stopped being able to experience things as mine before they became other people's." },
                { type: "text", char: "SARA", text: "Someone I grew up with got something big last month. And I spent three days on her page. Not even jealous exactly. Just — hollow. Like I was supposed to be part of something and I wasn't." },
                { type: "text", char: "MAYA", text: "What were you supposed to be part of?" },
                { type: "text", char: "SARA", text: "Whatever story gets told about this moment... I'm terrified of being the person who was around but didn't count." },
                { type: "text", char: "SARA", text: "I bought something after I saw her announcement. I don't even know why. Just went online and bought something I didn't need. And I felt better for about an hour." },
                { type: "text", char: "NARRATIVE", text: "Maya writes. We see it: Purchasing as suppression." },
                {
                    type: "choice",
                    prompt: "Sara asks: 'Is wanting to matter — is that a flaw? Or is it just what people are?'",
                    options: [
                        { text: "\"Wanting to matter is one of the most fundamental human drives. The work is building enough internal security that you don't require external confirmation.\"", score: 0 },
                        { text: "\"That's a question a lot of people are sitting with.\"", score: 1 },
                        { text: "\"I think wanting to matter is real... But the places we've been given to demonstrate mattering — visibility, recognition, output — those are very specific and very narrow.\"", score: 2 }
                    ]
                },
                { type: "action", nextScene: "scene_5_dinner" }
            ]
        },
        "scene_5_dinner": {
            bg: "assets/The Dinner.jpeg",
            sequence: [
                { type: "text", char: "NARRATIVE", text: "That evening. Maya has dinner with two friends. Easy conversation. Halfway through she notices she has mentioned, without being asked, that her practice has been getting attention lately." },
                { type: "text", char: "NARRATIVE", text: "That she has been thinking about writing something. That there is interest." },
                { type: "text", char: "NARRATIVE", text: "None of this is untrue. She finishes the sentence. Drinks her wine." },
                {
                    type: "choice",
                    prompt: "Does Maya notice what she just did?",
                    options: [
                        { text: "She finishes the sentence smoothly. The conversation moves on. She doesn't examine it.", score: 0 },
                        { text: "Something trails off at the end of the sentence. She doesn't pursue it. Her friend doesn't press.", score: 1 },
                        { text: "She stops mid-sentence. Laughs quietly. 'Sorry. I don't know why I said all that.'", score: 2 }
                    ]
                },
                { type: "action", nextScene: "scene_6" }
            ]
        },
        "scene_6": {
            bg: "assets/Therapy Room.jpeg",
            sequence: [
                { type: "text", char: "NARRATIVE", text: "Rohan. Third session. He has been thinking since the last one. Something has loosened slightly." },
                { type: "text", char: "ROHAN", text: "Something happened this week I want to talk about." },
                { type: "text", char: "MAYA", text: "Go ahead." },
                { type: "text", char: "ROHAN", text: "A former colleague — someone from my old firm who was always slightly ahead of me — I heard he's having a very bad year. The firm lost a major client, he's been sidelined." },
                { type: "text", char: "ROHAN", text: "I felt relieved. Not glad exactly — I don't wish him harm. But there was a — settling. Like a score I didn't know I was keeping had partially evened out." },
                { type: "text", char: "MAYA", text: "What was the score about?" },
                { type: "text", char: "ROHAN", text: "I think I needed him to have paid something. For all the times he was ahead of me and I had to pretend I wasn't keeping track." },
                { type: "text", char: "ROHAN", text: "I thought I was past this. I left. I opted out. I made the meaningful choice. And I still sat there calculating whether someone else's misfortune made my position better." },
                { type: "text", char: "MAYA", text: "That feeling — the relief — does it tell you something?" },
                { type: "text", char: "ROHAN", text: "It tells me I never actually left. I just moved the comparison somewhere I didn't have to look at it every day." },
                {
                    type: "choice",
                    prompt: "Rohan says: 'I thought opting out was enough. That the choice itself was the thing. But the mechanism just — kept running.'",
                    options: [
                        { text: "\"It takes sustained effort to rewire deeply held comparative frameworks. The fact that you're aware of it is significant progress.\"", score: 0 },
                        { text: "\"The awareness is the starting point.\"", score: 1 },
                        { text: "\"I think the mechanism runs whether we're inside the system or outside it. The only thing that changes it is looking at it directly — not managing it, not reframing it. Just — seeing it for what it is and deciding what you want to do with it from that position.\"", score: 2 }
                    ]
                },
                { type: "text", char: "NARRATIVE", text: "Session ends. Rohan leaves. Maya sits in the empty room for longer than usual. The plant on her desk is fully alive now. She looks at the notepad. She picks up her pen." },
                { type: "text", char: "NARRATIVE", text: "She doesn't write anything. She just holds the pen." },
                { type: "action", nextScene: "scene_7" }
            ]
        },
        "ending_a": {
            bg: "assets/Maya's Appartment.jpeg",
            sequence: [
                { type: "text", char: "NARRATIVE", text: "Maya's apartment. A Sunday morning. The coffee machine. The plant on the windowsill is alive." },
                { type: "text", char: "NARRATIVE", text: "On the table: her phone, face down. And a sketchbook — old, found in a drawer last week." },
                { type: "text", char: "NARRATIVE", text: "Her phone lights up on the table. A notification. She doesn't look at it yet." },
                { type: "text", char: "NARRATIVE", text: "She picks up the phone first. Opens it. A notification about a peer's recent article getting traction in her field. She reads it. Her jaw tightens slightly. She puts the phone down." },
                { type: "text", char: "NARRATIVE", text: "She opens her laptop. Opens the half-finished article she hasn't touched in months. Reads the opening paragraph. It's good. She adds a sentence. Then another." },
                { type: "text", char: "NARRATIVE", text: "She writes for an hour. When she stops she reads it back. She thinks about who will read it. Whether it will be noticed. Whether it will be enough." },
                { type: "text", char: "NARRATIVE", text: "She doesn't open the sketchbook. It stays on the table." },
                { type: "text", char: "NARRATIVE", text: "She was still inside it. She knew the mechanism and she was still inside it. The knowing had become its own form of currency — something to display, something to be good at. She would keep going. She was very good at going." },
                { type: "text", char: "THE END", text: "<h1 style='font-size: 3rem; font-family: var(--font-heading); font-weight: 700; color: #111; margin-bottom: 1rem;'>Ending A: Reinforcement</h1><p style='font-size: 1.25rem; font-style: normal; line-height: 1.6; color: #333;'><b>Why this ending?</b> You consistently picked choices that validated the status quo and focused on achievement and metrics. Maya remains trapped in the logic she helps her clients with, avoiding genuine self-reflection.</p>" },
                { type: "action", nextScene: "end" }
            ]
        },
        "ending_b": {
            bg: "assets/Maya's Appartment.jpeg",
            sequence: [
                { type: "text", char: "NARRATIVE", text: "Maya's apartment. A Sunday morning. The coffee machine. The plant on the windowsill is alive." },
                { type: "text", char: "NARRATIVE", text: "On the table: her phone, face down. And a sketchbook — old, found in a drawer last week." },
                { type: "text", char: "NARRATIVE", text: "She leaves the phone on the table. She makes a second coffee, this time sitting down. She looks at the sketchbook. She doesn't open it. She sits with it." },
                { type: "text", char: "NARRATIVE", text: "After a while she gets up. Goes to her desk. Opens the half-finished article. Reads it. Closes it. Opens it again. Adds one sentence. Something she actually thinks, not something she thinks will land. Saves it. Closes the laptop." },
                { type: "text", char: "NARRATIVE", text: "She picks up the sketchbook. Holds it. Doesn't open it. Puts it back on the table." },
                { type: "text", char: "NARRATIVE", text: "Something had shifted and she couldn't name it yet. Not enough to change anything visible. Enough to make the usual things feel slightly less automatic. She didn't know where that went. She was willing, for the first time in a while, to not know." },
                { type: "text", char: "THE END", text: "<h1 style='font-size: 3rem; font-family: var(--font-heading); font-weight: 700; color: #111; margin-bottom: 1rem;'>Ending B: Neutrality</h1><p style='font-size: 1.25rem; font-style: normal; line-height: 1.6; color: #333;'><b>Why this ending?</b> You actively made neutral choices, acknowledging feelings without challenging or reinforcing the systems. Maya sits in a healthy, albeit unresolved, middle-ground.</p>" },
                { type: "action", nextScene: "end" }
            ]
        },
        "ending_c": {
            bg: "assets/The Sketchbook.jpeg",
            sequence: [
                { type: "text", char: "NARRATIVE", text: "Maya's apartment. A Sunday morning. The coffee machine. The plant on the windowsill is alive." },
                { type: "text", char: "NARRATIVE", text: "On the table: her phone, face down. And a sketchbook — old, found in a drawer last week." },
                { type: "text", char: "NARRATIVE", text: "She doesn't look at the phone. She opens the sketchbook. Just opens it — without ceremony, without making it a decision. The first page is blank. She finds a pen. She draws something." },
                { type: "text", char: "NARRATIVE", text: "She draws for a long time. The coffee goes cold. The city keeps moving outside. She doesn't check the phone." },
                { type: "text", char: "NARRATIVE", text: "When she stops she looks at what she made. It's rough. It doesn't look like the work she used to do when she was better at it. She turns the page. Starts again." },
                { type: "text", char: "NARRATIVE", text: "She didn't think about whether it was good. That was the whole thing. Not the drawing — the not thinking about whether it was good. She didn't know how long it would last. She drew anyway." },
                { type: "text", char: "THE END", text: "<h1 style='font-size: 3rem; font-family: var(--font-heading); font-weight: 700; color: #111; margin-bottom: 1rem;'>Ending C: Rebellion</h1><p style='font-size: 1.25rem; font-style: normal; line-height: 1.6; color: #333;'><b>Why this ending?</b> You consistently challenged the 'validation loop' and chose to question the systems entirely. Maya finally breaks her performative cycle to do something purely for herself.</p>" },
                { type: "action", nextScene: "end" }
            ]
        }
    }
};
