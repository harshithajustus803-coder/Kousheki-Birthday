/* =====================================================
   KOUSHEKI'S MAGICAL BIRTHDAY WORLD
   Created with love by Harshitha ❤️
===================================================== */


/* =====================================================
   1. GLOBAL SETTINGS
===================================================== */

function $(id) {
    return document.getElementById(id);
}

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const target = $(screenId);

    if (target) {
        target.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================================
   2. BACKGROUND STARS
===================================================== */

function createBackgroundStars() {
    const container = document.querySelector(".stars");

    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < 100; i++) {
        const star = document.createElement("span");

        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 4 + "s";
        star.style.animationDuration =
            (2 + Math.random() * 4) + "s";

        container.appendChild(star);
    }
}


/* =====================================================
   3. BIRTHDAY CANDLE
===================================================== */

let candleBlown = false;

function blowCandle() {
    if (candleBlown) return;

    candleBlown = true;

    const flame = $("candleFlame");
    const status = $("candleStatus");
    const button = $("blowButton");
    const success = $("candleSuccess");

    if (flame) {
        flame.classList.add("extinguished");
    }

    if (status) {
        status.textContent =
            "Your wish has been sent to the universe! ✨";
    }

    if (button) {
        button.style.display = "none";
    }

    if (success) {
        success.classList.add("show");
    }

    createConfetti(35);
}


/* =====================================================
   4. MAGICAL DOOR
===================================================== */

function openDoor() {
    const door = $("door");

    if (door) {
        door.classList.add("open");
    }

    setTimeout(() => {
        showScreen("giftScreen");
    }, 1100);
}


/* =====================================================
   5. GIFT BOX
===================================================== */

let giftOpened = false;

function openGift() {
    if (giftOpened) return;

    giftOpened = true;

    const box = $("giftBox");
    const hint = $("giftHint");
    const message = $("giftMessage");

    if (box) {
        box.classList.add("opened");
    }

    if (hint) {
        hint.textContent =
            "A little surprise, just for you! 💗";
    }

    if (message) {
        message.classList.add("show");
    }

    createConfetti(35);
}


/* =====================================================
   6. PUZZLE GAME
===================================================== */

let selectedPieces = [];

function selectPiece(number) {
    if (selectedPieces.includes(number)) return;

    const status = $("puzzleStatus");
    const pieces = document.querySelectorAll(".puzzle-piece");

    if (number !== selectedPieces.length) {
        if (status) {
            status.textContent =
                "Not quite! Try the pieces in order: 1, 2, 3, 4. ❤️";
        }

        return;
    }

    if (!pieces[number]) return;

    pieces[number].classList.add("selected");
    pieces[number].textContent = "✓";

    selectedPieces.push(number);

    const progress = $("puzzleProgress");

    if (progress) {
        progress.textContent =
            selectedPieces.length + " / 4";
    }

    if (status) {
        status.textContent =
            selectedPieces.length + " of 4 pieces matched! ✨";
    }

    if (selectedPieces.length === 4) {
        if (status) {
            status.textContent =
                "Beautiful! You completed the puzzle! 💗";
        }

        const win = $("puzzleWin");

        if (win) {
            win.classList.add("show");
        }

        createConfetti(45);
    }
}

function resetPuzzle() {
    selectedPieces = [];

    document.querySelectorAll(".puzzle-piece").forEach(piece => {
        piece.classList.remove("selected");
    });

    const symbols = ["♡", "✦", "♡", "✧"];

    document.querySelectorAll(".puzzle-piece").forEach((piece, index) => {
        piece.textContent = symbols[index];
    });

    const status = $("puzzleStatus");
    const progress = $("puzzleProgress");
    const win = $("puzzleWin");

    if (status) {
        status.textContent =
            "Tap the pieces in order: 1, 2, 3, 4.";
    }

    if (progress) {
        progress.textContent = "0 / 4";
    }

    if (win) {
        win.classList.remove("show");
    }
}


/* =====================================================
   7. MEMORY MATCH GAME
===================================================== */

const memorySymbols = [
    "🌸", "🌙", "💗", "🦋", "⭐", "🎀",
    "🌸", "🌙", "💗", "🦋", "⭐", "🎀"
];

let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let memoryMoves = 0;
let memoryLocked = false;
let memoryTimer = null;

function shuffleCards() {
    const cards = [...memorySymbols];

    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    return cards;
}

function setupMemoryGame() {
    memoryCards = shuffleCards();

    flippedCards = [];
    matchedPairs = 0;
    memoryMoves = 0;
    memoryLocked = false;

    if (memoryTimer) {
        clearTimeout(memoryTimer);
        memoryTimer = null;
    }

    const moves = $("memoryMoves");
    const matches = $("memoryMatches");
    const status = $("memoryGameStatus");
    const win = $("memoryGameWin");

    if (moves) moves.textContent = "0";
    if (matches) matches.textContent = "0 / 6";

    if (status) {
        status.textContent = "Find all six matching pairs.";
    }

    if (win) {
        win.classList.remove("show");
    }

    const tiles = document.querySelectorAll(".memory-tile");

    tiles.forEach((tile, index) => {
        tile.textContent = "?";
        tile.classList.remove("flipped", "matched");
        tile.disabled = false;
        tile.setAttribute("aria-label", "Hidden card");
    });
}

function flipMemoryCard(index) {
    if (memoryLocked) return;

    const tiles = document.querySelectorAll(".memory-tile");
    const tile = tiles[index];

    if (!tile) return;

    if (
        tile.classList.contains("flipped") ||
        tile.classList.contains("matched")
    ) {
        return;
    }

    tile.textContent = memoryCards[index];
    tile.classList.add("flipped");

    tile.setAttribute(
        "aria-label",
        "Card " + memoryCards[index]
    );

    flippedCards.push(index);

    if (flippedCards.length === 2) {
        memoryMoves++;

        const moves = $("memoryMoves");

        if (moves) {
            moves.textContent = memoryMoves;
        }

        checkMemoryMatch();
    }
}

function checkMemoryMatch() {
    const tiles = document.querySelectorAll(".memory-tile");

    const firstIndex = flippedCards[0];
    const secondIndex = flippedCards[1];

    if (memoryCards[firstIndex] === memoryCards[secondIndex]) {

        tiles[firstIndex].classList.add("matched");
        tiles[secondIndex].classList.add("matched");

        flippedCards = [];
        matchedPairs++;

        const matches = $("memoryMatches");

        if (matches) {
            matches.textContent = matchedPairs + " / 6";
        }

        if (matchedPairs === 6) {
            const status = $("memoryGameStatus");
            const win = $("memoryGameWin");

            if (status) {
                status.textContent =
                    "All pairs matched! Amazing memory! 🎉";
            }

            if (win) {
                win.classList.add("show");
            }

            createConfetti(55);
        }

    } else {

        memoryLocked = true;

        memoryTimer = setTimeout(() => {
            tiles[firstIndex].textContent = "?";
            tiles[secondIndex].textContent = "?";

            tiles[firstIndex].classList.remove("flipped");
            tiles[secondIndex].classList.remove("flipped");

            flippedCards = [];
            memoryLocked = false;
            memoryTimer = null;

        }, 850);
    }
}

function resetMemoryGame() {
    setupMemoryGame();
}


/* =====================================================
   8. FRIENDSHIP QUIZ
===================================================== */

const quizQuestions = [
    {
        question: "What made Kousheki stand out in her school days?",
        options: [
            "Her love for dancing",
            "Her academic achievements",
            "Her sports career",
            "Her singing"
        ],
        answer: 1,
        explanation:
            "She was the little topper! 📚"
    },
    {
        question: "Which school year holds a special friendship memory for Harshitha and Kousheki?",
        options: [
            "8th Standard",
            "9th Standard",
            "11th Standard",
            "College"
        ],
        answer: 2,
        explanation:
            "Their friendship became special during 11th standard. ❤️"
    },
    {
        question: "What changed after their 11th standard days?",
        options: [
            "They joined the same college",
            "Kousheki changed schools",
            "They moved to another city together",
            "They became classmates again"
        ],
        answer: 1,
        explanation:
            "Kousheki changed schools in 12th standard."
    },
    {
        question: "When did Kousheki's first love story begin?",
        options: [
            "8th Standard",
            "9th Standard",
            "10th Standard",
            "College"
        ],
        answer: 2,
        explanation:
            "That chapter began during her 10th standard days."
    },
    {
        question: "Which little milestone recently brought happiness to her family?",
        options: [
            "A graduation",
            "A first birthday celebration",
            "A school reunion",
            "A new school admission"
        ],
        answer: 1,
        explanation:
            "Her little one recently celebrated a first birthday. 🎂"
    }
];

let quizIndex = 0;
let quizScore = 0;
let quizStarted = false;
let quizAnswered = false;

function startQuiz() {
    quizIndex = 0;
    quizScore = 0;
    quizStarted = true;
    quizAnswered = false;

    const card = $("quizCard");
    const result = $("quizResult");

    if (card) card.style.display = "block";
    if (result) result.classList.remove("show");

    displayQuizQuestion();
}

function displayQuizQuestion() {
    const question = quizQuestions[quizIndex];

    const number = $("quizQuestionNumber");
    const score = $("quizScore");
    const questionText = $("quizQuestion");
    const options = $("quizOptions");
    const feedback = $("quizFeedback");

    if (!question || !options) return;

    if (number) {
        number.textContent =
            "QUESTION " + (quizIndex + 1) +
            " OF " + quizQuestions.length;
    }

    if (score) {
        score.textContent = "SCORE: " + quizScore;
    }

    if (questionText) {
        questionText.textContent = question.question;
    }

    if (feedback) {
        feedback.textContent = "";
    }

    quizAnswered = false;
    options.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = option;

        button.addEventListener("click", () => {
            answerQuiz(index);
        });

        options.appendChild(button);
    });
}

function answerQuiz(selectedIndex) {
    if (!quizStarted || quizAnswered) return;

    const question = quizQuestions[quizIndex];
    const buttons = $("quizOptions").querySelectorAll("button");
    const feedback = $("quizFeedback");

    if (!question) return;

    quizAnswered = true;

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && index !== question.answer) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === question.answer) {
        quizScore++;

        if (feedback) {
            feedback.textContent =
                "Correct! " + question.explanation;
        }
    } else {
        if (feedback) {
            feedback.textContent =
                question.explanation;
        }
    }

    const score = $("quizScore");

    if (score) {
        score.textContent = "SCORE: " + quizScore;
    }

    setTimeout(() => {
        quizIndex++;

        if (quizIndex < quizQuestions.length) {
            displayQuizQuestion();
        } else {
            finishQuiz();
        }
    }, 1600);
}

function finishQuiz() {
    quizStarted = false;

    const card = $("quizCard");
    const result = $("quizResult");
    const title = $("quizResultTitle");
    const text = $("quizResultText");

    if (card) {
        card.style.display = "none";
    }

    if (title) {
        title.textContent =
            quizScore === 5
                ? "Perfect Score! 🌟"
                : "Quiz Completed! 💗";
    }

    if (text) {
        text.textContent =
            "You scored " + quizScore + " out of 5. " +
            "Every memory is special, and every moment tells a story!";
    }

    if (result) {
        result.classList.add("show");
    }

    createConfetti(35);
}

function restartQuiz() {
    const card = $("quizCard");

    if (card) {
        card.style.display = "block";
    }

    startQuiz();
}


/* =====================================================
   9. SECRET ENVELOPES
===================================================== */

const envelopeMessages = [
    {
        title: "A Reminder to Yourself 💗",
        message:
            "You do not have to be perfect to deserve happiness. You are allowed to make mistakes, learn, grow and begin again. Please be as kind to yourself as you are to the people you love."
    },
    {
        title: "A Little Birthday Wish ✨",
        message:
            "May your heart find peace, may your days hold beautiful surprises, and may you always have the courage to follow your dreams. You deserve a life filled with genuine happiness."
    },
    {
        title: "A Message From Harshitha 💌",
        message:
            "I will always remember our 11th standard days with a smile. Even though life took us along different paths, I am grateful that our friendship became one of my beautiful school memories."
    }
];

function openEnvelope(index) {
    const modal = $("envelopeMessage");
    const text = $("envelopeText");

    const message = envelopeMessages[index];

    if (!modal || !text || !message) return;

    text.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = message.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = message.message;

    text.appendChild(heading);
    text.appendChild(paragraph);

    modal.classList.add("show");
}

function closeEnvelope() {
    const modal = $("envelopeMessage");

    if (modal) {
        modal.classList.remove("show");
    }
}


/* =====================================================
   10. SEVEN CHAPTERS - FULL STORY
===================================================== */

const chapters = [

    {
        number: "CHAPTER 01",
        title: "The Little Topper",
        image: "images/WhatsApp Image 2026-12-25 at 06.24.39.jpeg",

        story: `Every story has a beginning. Yours begins in those school days, when you were known as the little topper.

You were someone who stood out through your dedication to studies. While school was filled with lessons, examinations and everyday classroom moments, you were quietly creating your own identity through your hard work.

Being a topper is not just about marks on a report card. It is also about the effort behind them, the determination to do better and the discipline to keep moving forward.

And somewhere in those ordinary school days, a beautiful story was slowly taking shape.

Maybe you did not know it then, but those days would become memories you would carry into so many different chapters of life.

This was only the beginning. ❤️`
    },

    {
        number: "CHAPTER 02",
        title: "Our 11th Standard",
        image: "images/WhatsApp Image 2026-12-25 at 06.24.38 (1).jpeg",

        story: `Some school years become special not because of what we studied, but because of the people who became part of our everyday lives.

For me, our 11th standard was one of those years.

That was when our friendship became a beautiful part of my school memories. The classroom, the conversations, the little moments and the ordinary days slowly became memories that I would never want to forget.

We did not know how quickly those days would pass. At that age, we were simply living each day, laughing, talking and making memories without thinking about how precious they would become later.

Then life brought a change. When 12th standard came, you changed schools, and our everyday classroom world was no longer the same.

But distance and changing circumstances do not erase the value of memories.

Whenever I think about our school days, I will always have a special place in my heart for that chapter.

Our 11th standard chapter. Our little friendship story. ❤️`
    },

    {
        number: "CHAPTER 03",
        title: "A Chapter Called Love",
        image:"images/WhatsApp Image 2026-12-25 at 06.24.38 (2).jpeg",
        story: `Life does not always follow the plans that other people imagine for us.

Sometimes, feelings arrive quietly. Sometimes, a person becomes important to our heart before we fully understand what that feeling means.

Your own story of love began during your 10th standard days. It became a chapter that was deeply personal, one that you carried quietly while life continued around you.

Love, especially when we are young, can bring happiness, confusion, hope and fear all at once.

And sometimes, the hardest part is not the feeling itself, but trying to understand how it fits into the expectations and relationships around us.

There is no need to look at your past with anger. You were growing, learning and experiencing life with the understanding you had at that time.

Every chapter has its own emotions. Every chapter teaches us something.

This one is simply a part of your journey, not the whole definition of who you are. ❤️`
    },

    {
        number: "CHAPTER 04",
        title: "A New Beginning",
        image: "images/WhatsApp Image 2026-12-25 at 06.24.38 (3).jpeg",

        story: `As time moved forward, life brought you to another important turning point.

At a young age, you stepped into a new phase of life through marriage. It was a major change, bringing new responsibilities, new experiences and a different everyday world.

Sometimes, life changes faster than we expect. One day we are living through school memories, and before we realise it, we are standing in a completely different chapter.

There may have been moments when everything felt unfamiliar. There may have been things you had to learn along the way.

But a new beginning does not mean that the person you were before has disappeared.

The little girl who studied hard, the school friend who shared those 11th standard memories, and the young person who had dreams of her own are all still parts of you.

You are allowed to carry every version of yourself with love.

Your journey did not end with one change. It simply turned a new page. ❤️`
    },

    {
        number: "CHAPTER 05",
        title: "Learning to Forgive Herself",
        image:"images/WhatsApp Image 2026-12-25 at 06.24.38.jpeg",

        story: `There are some thoughts that become heavier when the world becomes quiet.

Sometimes, when the day is over and everything around us is still, the mind starts remembering things we wish we had handled differently.

You have carried a feeling of guilt about your father, especially because he trusted you and believed you would not fall in love.

That feeling may be difficult to explain. It may return even when you are trying to move forward.

But I want you to remember something important.

You can love your father deeply and still acknowledge that you had your own feelings and experiences.

You can respect the trust someone placed in you without spending the rest of your life punishing yourself.

You were young. You were learning about emotions, relationships and life. You did not have all the answers then, just as none of us has all the answers now.

Your past deserves understanding, not endless punishment.

If you could speak to your younger self, perhaps you would tell her to be careful, to communicate and to think about the people who love her.

But you would not want her to suffer forever.

So please, slowly learn to offer yourself that same kindness.

Forgiving yourself does not mean that every decision was perfect. It means accepting that you are human, learning from your experiences and allowing yourself to live peacefully.

You deserve that peace.

You deserve to smile without feeling that you have to earn the right to be happy.

And you deserve to look at the future with hope.

Please be gentle with your heart. ❤️`
    },

    {
        number: "CHAPTER 06",
        title: "A Love Called Family",
        image: "images/WhatsApp Image 2026-12-25 at 06.36.44.jpeg",
        story: `And then life brought another beautiful chapter into your world.

The arrival of your little one introduced a kind of love that is difficult to describe with words.

A tiny smile, little hands, innocent expressions and those everyday moments that slowly become the most precious memories.

Recently, that little one celebrated a first birthday. One whole year of tiny milestones, new experiences and moments that will always hold a special place in your heart.

A child's first year is not just a collection of photographs. It is a year filled with learning, patience, sleepless moments, laughter and countless little discoveries.

You are also growing through this chapter, learning something new every day.

There will be days when everything feels easy and days when everything feels challenging.

But remember that you do not have to be a perfect mother. You only have to keep giving love, learning and growing, one day at a time.

May your little one's life be filled with health, happiness and beautiful opportunities.

And may you always find little moments to celebrate yourself too.

This chapter is still unfolding, and it is already filled with so much meaning. ❤️`
    },

    {
        number: "CHAPTER 07",
        title: "A Beautiful Bond",
        image: "images/WhatsApp Image 2026-12-25 at 06.24.37.jpeg",

        story: `And here we are, at the seventh chapter.

But this is not really an ending.

It is simply a little pause to look back at everything that has brought you to this moment.

The little topper from school. The friend from 11th standard. The young girl who experienced love. The person who stepped into a new beginning. The woman learning to make peace with her past. The mother creating beautiful memories with her child.

Every version of you belongs in this story.

You do not need to erase any chapter to become a better person. You do not have to be defined by one mistake, one decision or one difficult memory.

You are allowed to grow beyond your past.

There are still so many things waiting for you: new dreams, new experiences, new reasons to laugh and countless beautiful memories that have not happened yet.

I hope you always find the courage to choose peace.

I hope you never forget your worth.

And I hope that, even on difficult days, you remember that your story is still being written.

Happy Birthday, Kousheki.

May the chapters ahead be kinder, brighter and more beautiful than you ever imagined.

With love,
Harshitha. ❤️`
    }

];

let currentChapter = 0;

function openChapter(index) {
    if (index < 0 || index >= chapters.length) return;

    currentChapter = index;
    displayChapter();
}

function displayChapter() {
    const chapter = chapters[currentChapter];

    if (!chapter) return;

    const number = $("chapterNumber");
    const title = $("chapterTitle");
    const story = $("chapterStory");
    const image = $("chapterImage");
    const modal = $("chapterModal");

    if (number) {
        number.textContent = chapter.number;
    }

    if (title) {
        title.textContent = chapter.title;
    }

    if (story) {
        story.textContent = chapter.story;
    }

    if (image) {
        image.style.display = "block";
        image.src = chapter.image;

        image.onerror = function () {
            this.style.display = "none";
        };
    }

    if (modal) {
        modal.classList.add("show");
    }

    const previous = $("prevChapter");
    const next = $("nextChapter");

    if (previous) {
        previous.disabled = currentChapter === 0;
    }

    if (next) {
        next.textContent =
            currentChapter === chapters.length - 1
                ? "Finish Story ❤️"
                : "Next Chapter →";
    }
}

function changeChapter(direction) {
    const nextIndex = currentChapter + direction;

    if (nextIndex < 0) return;

    if (nextIndex >= chapters.length) {
        closeChapter();
        showScreen("wishScreen");
        return;
    }

    currentChapter = nextIndex;
    displayChapter();
}

function closeChapter() {
    const modal = $("chapterModal");

    if (modal) {
        modal.classList.remove("show");
    }
}


/* =====================================================
   11. WISH GARDEN
===================================================== */

const wishes = [
    "May your heart always find peace, even on the busiest days. 🌸",

    "May you always have the courage to follow your dreams. ✨",

    "May your little one grow surrounded by love, laughter and happiness. 🦋",

    "May every difficult chapter lead you towards brighter days. 🌙",

    "May you never forget how special and precious you are. ❤️"
];

function showWish(index) {
    const message = $("wishMessage");

    if (!message || !wishes[index]) return;

    message.textContent = wishes[index];

    createConfetti(12);
}


/* =====================================================
   12. PERSONAL LETTER
===================================================== */

function openLetter() {
    const envelope = $("letterEnvelope");
    const content = $("letterContent");

    if (envelope) {
        envelope.classList.add("opened");
    }

    if (content) {
        content.classList.add("show");
    }
}


/* =====================================================
   13. GRAND BIRTHDAY CELEBRATION
===================================================== */

function celebrate() {
    showScreen("finalScreen");

    const message = $("celebrationMessage");

    if (message) {
        message.classList.add("show");
    }

    createConfetti(120);
}


/* =====================================================
   14. CONFETTI EFFECT
===================================================== */

function createConfetti(amount = 50) {
    const colors = [
        "#f5a9d0",
        "#e9ca91",
        "#b99aff",
        "#ffffff",
        "#ff80b5"
    ];

    for (let i = 0; i < amount; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 6500);
    }
}


/* =====================================================
   15. REPLAY THE WHOLE WEBSITE
===================================================== */

function replayWebsite() {

    // Reset candle
    candleBlown = false;

    if ($("candleFlame")) {
        $("candleFlame").classList.remove("extinguished");
    }

    if ($("candleStatus")) {
        $("candleStatus").textContent =
            "Make a wish and blow the candle 🕯️";
    }

    if ($("blowButton")) {
        $("blowButton").style.display = "inline-flex";
    }

    if ($("candleSuccess")) {
        $("candleSuccess").classList.remove("show");
    }

    // Reset door
    if ($("door")) {
        $("door").classList.remove("open");
    }

    // Reset gift
    giftOpened = false;

    if ($("giftBox")) {
        $("giftBox").classList.remove("opened");
    }

    if ($("giftHint")) {
        $("giftHint").textContent = "Tap your gift box 🎁";
    }

    if ($("giftMessage")) {
        $("giftMessage").classList.remove("show");
    }

    // Reset puzzle
    resetPuzzle();

    // Reset memory game
    setupMemoryGame();

    // Reset quiz
    quizIndex = 0;
    quizScore = 0;
    quizStarted = false;
    quizAnswered = false;

    if ($("quizCard")) {
        $("quizCard").style.display = "block";
    }

    if ($("quizResult")) {
        $("quizResult").classList.remove("show");
    }

    if ($("quizQuestion")) {
        $("quizQuestion").textContent = "Ready for the quiz?";
    }

    if ($("quizOptions")) {
        $("quizOptions").innerHTML =
            '<button type="button" onclick="startQuiz()">Start Quiz</button>';
    }

    if ($("quizQuestionNumber")) {
        $("quizQuestionNumber").textContent = "QUESTION 1 OF 5";
    }

    if ($("quizScore")) {
        $("quizScore").textContent = "SCORE: 0";
    }

    if ($("quizFeedback")) {
        $("quizFeedback").textContent = "";
    }

    // Close any open messages
    closeEnvelope();
    closeChapter();

    // Reset story
    currentChapter = 0;

    // Reset letter
    if ($("letterEnvelope")) {
        $("letterEnvelope").classList.remove("opened");
    }

    if ($("letterContent")) {
        $("letterContent").classList.remove("show");
    }

    // Reset celebration
    if ($("celebrationMessage")) {
        $("celebrationMessage").classList.remove("show");
    }

    // Clear old confetti
    document.querySelectorAll(".confetti").forEach(piece => {
        piece.remove();
    });

    // Return to the first screen
    showScreen("welcomeScreen");

    createBackgroundStars();
}


/* =====================================================
   16. KEYBOARD SUPPORT
===================================================== */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeEnvelope();
        closeChapter();
    }

});


/* =====================================================
   17. INITIAL SETUP
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    createBackgroundStars();

    setupMemoryGame();

    console.log(
        "Kousheki's Magical Birthday World is ready! ❤️"
    );

});
// STORY DIRECT PREVIEW
document.addEventListener("DOMContentLoaded", function () {
    showScreen("storyScreen");
    openChapter(0);
});
