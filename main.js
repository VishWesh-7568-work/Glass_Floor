const state = {
    currentSceneId: "scene_1",
    currentIndex: 0,
    score: 0,
    currentStep: 0,
    totalSteps: 105,
    isTyping: false,
    fullTextCache: ""
};

let typeInterval;

// Start DOM Elements
const bgImage = document.getElementById("background-image");
const storyTextContainer = document.getElementById("story-text-container");
const choicesContainer = document.getElementById("choices-container");

function init() {
    // Check save state
    const saved = localStorage.getItem('glassFloorSave');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            Object.assign(state, parsed);
            state.isTyping = false; // Reset typing logic on load
        } catch (e) { }
    }

    loadSequence();

    // Add global click listener to advance dialogue
    document.addEventListener("click", (e) => {
        // If clicking a choice, do nothing
        if (e.target.closest("#choices-container")) return;

        // Advance story ONLY if choices are not currently displayed
        if (choicesContainer.innerHTML === '') {
            advanceSequence();
        }
    });

    // Add keyboard advancement
    document.addEventListener("keydown", (e) => {
        if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight") {
            if (choicesContainer.innerHTML === '') {
                advanceSequence();
            }
        }
    });
}

function loadSequence() {
    if (state.currentSceneId === "scene_7") {
        // Handle branching ending
        if (state.score <= 5) {
            state.currentSceneId = "ending_a";
        } else if (state.score <= 10) {
            state.currentSceneId = "ending_b";
        } else {
            state.currentSceneId = "ending_c";
        }
    }

    if (state.currentSceneId === "end") {
        return; // Halt logic
    }

    const sceneDetails = content.scenes[state.currentSceneId];

    if (sceneDetails.bg) {
        bgImage.style.backgroundImage = `url("${sceneDetails.bg}")`;
    }

    renderNextItem();
}

function advanceSequence() {
    if (state.isTyping) {
        // Skip typing immediately
        state.isTyping = false;
        clearInterval(typeInterval);
        const textBlocks = storyTextContainer.querySelectorAll('p:not(.character-name)');
        if (textBlocks.length > 0 && state.fullTextCache) {
            textBlocks[textBlocks.length - 1].innerHTML = state.fullTextCache;
        }
        return;
    }

    state.currentStep++;
    const pb = document.getElementById("progress-bar");
    if (pb) pb.style.width = `${Math.min((state.currentStep / state.totalSteps) * 100, 100)}%`;

    const sceneDetails = content.scenes[state.currentSceneId];
    if (state.currentIndex + 1 < sceneDetails.sequence.length) {
        state.currentIndex++;
        saveState();
        renderNextItem();
    }
}

function saveState() {
    localStorage.setItem('glassFloorSave', JSON.stringify({
        currentSceneId: state.currentSceneId,
        currentIndex: state.currentIndex,
        score: state.score,
        currentStep: state.currentStep
    }));
}

function renderNextItem() {
    const sceneDetails = content.scenes[state.currentSceneId];
    if (!sceneDetails) return;
    const item = sceneDetails.sequence[state.currentIndex];

    // Clear out choices
    choicesContainer.innerHTML = '';
    choicesContainer.classList.add("hidden");
    choicesContainer.classList.remove("visible");

    updatePortrait(item.char);

    if (item.type === "text") {
        // Create new text block element
        const block = document.createElement("div");
        block.className = "text-block";

        let charHTML = '';
        let textClass = '';
        if (item.char && item.char !== "NARRATIVE" && item.char !== "THE END") {
            charHTML = `<span class="character-name">${item.char}</span>`;
            textClass = "dialogue-text";
        } else if (item.char === "NARRATIVE") {
            textClass = "narrative-text";
        } else if (item.char === "THE END") {
            charHTML = `<p class="character-name" style="text-align:center; font-size:1.5rem; letter-spacing:0.3em">${item.char}</p>`;
            textClass = "narrative-text center-text";
        }

        block.innerHTML = charHTML + `<p class="${textClass}"></p>`;
        storyTextContainer.appendChild(block);

        // Remove oldest blocks if more than 3 are present to keep it minimalist
        while (storyTextContainer.children.length > 3) {
            storyTextContainer.removeChild(storyTextContainer.firstElementChild);
        }

        // Trigger block animation
        setTimeout(() => {
            block.classList.add("visible");
        }, 50);

        // Typewriter effect logic
        state.isTyping = true;
        state.fullTextCache = item.text;
        const targetP = block.querySelector(`p.${textClass.split(' ')[0]}`);
        let c = 0;

        clearInterval(typeInterval);
        typeInterval = setInterval(() => {
            if (c < item.text.length) {
                targetP.innerHTML += item.text.charAt(c);
                c++;
            } else {
                state.isTyping = false;
                clearInterval(typeInterval);
            }
        }, 25); // typing speed

        // Auto scroll down subtly
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });

    } else if (item.type === "choice") {
        const promptBlock = document.createElement("div");
        promptBlock.className = "text-block";
        promptBlock.innerHTML = `<p class="narrative-text" style="font-weight: 500">${item.prompt}</p>`;
        storyTextContainer.appendChild(promptBlock);

        item.options.forEach((opt) => {
            const btn = document.createElement("button");
            btn.className = "choice-btn";
            btn.innerHTML = opt.text;
            btn.addEventListener("click", function () {
                handleChoice(opt.score, this);
            });
            choicesContainer.appendChild(btn);
        });

        choicesContainer.classList.remove("hidden");

        setTimeout(() => {
            promptBlock.classList.add("visible");
            choicesContainer.classList.add("visible");
        }, 50);

    } else if (item.type === "action") {
        if (item.nextScene) {
            state.currentSceneId = item.nextScene;
            state.currentIndex = 0;

            // Fade out everything and start next scene
            storyTextContainer.style.opacity = 0;
            setTimeout(() => {
                storyTextContainer.innerHTML = '';
                storyTextContainer.style.transition = 'opacity 1s';
                storyTextContainer.style.opacity = 1;
                loadSequence();
            }, 1000);
        }
    }
}

function updatePortrait(charName) {
    const portraitImg = document.getElementById("character-portrait");
    if (!portraitImg) return;

    // Remove portrait on narrative or if typing logic is skipped
    if (!charName || charName === "NARRATIVE" || charName === "THE END") {
        portraitImg.style.opacity = 0;
        return;
    }

    const nameStr = charName.replace(" (V.O.)", "");
    let fileName = "";

    if (["DANIEL", "MAYA", "SARA"].includes(nameStr)) {
        fileName = nameStr;
    } else if (nameStr === "ROHAN") {
        fileName = "Rahul";
    }

    if (fileName) {
        portraitImg.src = `assets/${fileName}.svg`;
        portraitImg.style.opacity = 1;
    } else {
        portraitImg.style.opacity = 0;
    }
}

function handleChoice(scoreValue, btnElement) {
    // Add visual feedback (green borderline and slight tint)
    btnElement.style.borderColor = "#4CAF50";
    btnElement.style.borderWidth = "2px";
    btnElement.style.backgroundColor = "rgba(76, 175, 80, 0.1)";
    btnElement.style.color = "#4CAF50";

    // Disable all buttons immediately so user can't double click
    const allBtns = document.querySelectorAll(".choice-btn");
    allBtns.forEach(b => b.style.pointerEvents = "none");

    // Pause for 1 second before advancing scene so user sees the green confirmation
    setTimeout(() => {
        state.score += scoreValue;
        advanceSequence();
    }, 1000);
}

function resetGame() {
    localStorage.removeItem('glassFloorSave');
    location.reload();
}

window.onload = init;
