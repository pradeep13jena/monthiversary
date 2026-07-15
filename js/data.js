/*
|--------------------------------------------------------------------------
| OUR STORY ❤️
| data.js
|--------------------------------------------------------------------------
| This file holds EVERY piece of personal content used across the site.
| You can edit anything here without touching the other files.
|--------------------------------------------------------------------------
*/

const APP = {
    title: "Our Story",
    subtitle: "May 14 ❤️ July 14",
    months: "2 Months",
    author: "Pradeep",

    // Used by the little "days together" badge in the corner.
    // Format: YYYY-MM-DD
    startDate: "2026-05-14",

    nextDate: {
        title: "Our Next Memory",
        place: "Katsutori",
        map: "https://maps.app.goo.gl/EYbXdoPHabUzw4K59"
    }
};


/* -------------------------------------------------------------------------- */
/*                                   THEME                                     */
/* -------------------------------------------------------------------------- */
/* These drive the CSS variables in style.css automatically (see app.js).     */

const THEME = {
    colors: {
        background: "#FFF8F2",
        paper: "#FFFCF8",
        paperDark: "#F7EFE8",
        rose: "#E68AA7",
        roseDark: "#C85C85",
        gold: "#D8B26E",
        text: "#4D403B",
        subtitle: "#7A6A64",
        border: "#E8DDD2",
        success: "#5B9A6C",
        shadow: "rgba(0,0,0,.08)"
    },
    fonts: {
        heading: "'DM Serif Display', serif",
        body: "'Poppins', sans-serif",
        letter: "'Cormorant Garamond', serif"
    }
};


/* -------------------------------------------------------------------------- */
/*                              CHAPTER TITLES                                 */
/* -------------------------------------------------------------------------- */

const CHAPTER_TITLES = [
    { number: "Chapter One",   title: "The Beginning",           subtitle: "Happy Two Months ❤️" },
    { number: "Chapter Two",   title: "Our Silly Moments",       subtitle: "The fun never really stopped." },
    { number: "Chapter Three", title: "Do You Remember?",        subtitle: "Let's see how well you know us." },
    { number: "Chapter Four",  title: "Our Little Memories",     subtitle: "The little things I never want to forget." },
    { number: "Chapter Five",  title: "Little Moments I Love",   subtitle: "Some moments deserve to be unlocked forever." },
    { number: "Chapter Six",   title: "What I Never Say Enough", subtitle: "This one's from my heart." },
    { number: "Final Chapter", title: "The Next Page",           subtitle: "Let's keep writing our story together." }
];


/* -------------------------------------------------------------------------- */
/*                                   QUIZ                                      */
/* -------------------------------------------------------------------------- */

const QUIZ = [
    {
        question: "Where was our first sneaky kiss?",
        options: ["Your House", "My House", "Staircase", "Rmall", "Gully"],
        answer: 0,
        success: "🥹 You remembered. I still smile every time that memory sneaks into my head. Who would've thought one little kiss would become the beginning of our favorite story? ❤️"
    },
    {
        question: "Who kissed first?",
        options: ["You", "Me"],
        answer: 0,
        success: "💋 Exactly! You made the first move... and I'm so glad you did. I don't think either of us knew that moment would change everything. ❤️"
    },
    {
        question: "Who confessed first?",
        options: ["You", "Me"],
        answer: 1,
        success: "❤️ Correct! I said it first... but falling for you was the easiest thing I've ever done. Looking back, I'd confess to you all over again."
    },
    {
        question: "Who loves more?",
        options: ["You ❤️", "Me ❤️", "We both do ❤️"],
        answer: null,
        special: true,
        success: "❤️ There isn't a right answer. I just hope we spend our whole lives trying to out-love each other. That's a competition I never want either of us to lose."
    },
    {
        question: "Who's prettier?",
        options: ["Me", "You"],
        answer: 1,
        shakeWrong: true,
        success: "✨ Finally! Correct. Not even close. You're the prettiest girl in my world... and I hope you never forget that. ❤️"
    }
];


/* -------------------------------------------------------------------------- */
/*                               MEMORY MACHINE                               */
/* -------------------------------------------------------------------------- */

const MEMORIES = [

    {
        icon: "❤️",
        title: "Our First Month",
        text: "I'll never forget our first month anniversary. We twinned in our red shirts, and hearing you sing 'Dear Diary, I Met a Boy' is a memory I'll always keep close to my heart."
    },
    {
        icon: "🏍️",
        title: "The Sahad Ride",
        text: "Remember the day I went to Sahad to bring Rakesh's bike? We spent almost the entire day talking, and I don't think either of us realized we'd never stop after that."
    },
    {
        icon: "😂",
        title: "The Sit-ups",
        text: "Remember when you got mad at me and made me do sit-ups? I still can't believe I actually did them... although I'd probably do them all over again just to make you smile."
    },
    {
        icon: "🛺",
        title: "Seven More Minutes",
        text: "After we made out, I remember resting my head on you in the rickshaw while we talked about us. It was one of those conversations that stays with you. The next day, you told me it was your 'last seven minutes'... and somehow those seven minutes became one of my favorite memories with you."
    },
    {
        icon: "🪜",
        title: "The Staircase",
        text: "The staircase... our hearts were pounding so fast it felt like someone would definitely catch us. Looking back now, it's honestly one of the funniest memories we have."
    },
    {
        icon: "🌧️",
        title: "The Rain",
        text: "I still remember coming back from Igatpuri completely soaked. The rain didn't matter. I was just excited that I'd still get to see you that day."
    },
    {
        icon: "🏍️",
        title: "Bike Rides",
        text: "I don't think we've ever finished a bike ride without stealing at least one kiss. At this point, I'd be disappointed if we did."
    },
    {
        icon: "🤍",
        title: "My Baby",
        text: "Every time you call me 'my baby', I smile like an idiot. I don't think that'll ever change."
    },
    {
        icon: "😂",
        title: "Your Laugh",
        text: "One of my favorite sounds in the whole world is your laugh. If I can make you laugh, I already know it's been a good day."
    },
    {
        icon: "✨",
        title: "The Soul",
        text: "You once told me I was the soul of this relationship. I don't think you realize how often I think about those words."
    },
    {
        icon: "🌸",
        title: "Ordinary Days",
        text: "You somehow have this magic of turning the most ordinary days into memories I'll never want to forget."
    },
    {
        icon: "❤️",
        title: "Home",
        text: "My favorite place has never really been a place since I met you. It's always been wherever you are."
    }

];


/* -------------------------------------------------------------------------- */
/*                                KISS COUNTER                                */
/* -------------------------------------------------------------------------- */

const KISSES = [
    "❤️ Forehead kiss unlocked.",
    "❤️ Nose kiss unlocked.",
    "❤️ Cheek kiss unlocked.",
    "❤️ Another forehead kiss because one isn't enough.",
    "❤️ Bike ride kiss unlocked.",
    "❤️ The 'one more before you leave' kiss.",
    "❤️ The kiss that somehow becomes five kisses.",
    "❤️ Hug unlocked.",
    "❤️ Holding your hand forever.",
    "❤️ Looking at you and smiling for absolutely no reason.",
    "❤️ Your beautiful eyes still distract me.",
    "❤️ Your smile is still my favorite view.",
    "❤️ I don't think you realize how gorgeous you are.",
    "❤️ Your hair always distracts me.",
    "❤️ Your cheeks deserve extra kisses.",
    "❤️ I love the way you look at me.",
    "❤️ I love every little part of you because it's you.",
    "❤️ Every kiss from you still feels like the first one.",
    "❤️ My favorite place has always been next to you.",
    "❤️ One more kiss... just because I missed you."
];


/* -------------------------------------------------------------------------- */
/*                                   LETTER                                    */
/* -------------------------------------------------------------------------- */
/* Empty strings "" act as paragraph breaks.                                  */
/* Everything up to "Two months down." is typed on the Letter page.           */
/* From "Two months down." onward is used on the final "Next Page".           */

const LETTER = [
    "I know we've fought.",
    "I know we've annoyed each other.",
    "I know I'll probably annoy you again.",
    "But...",
    "there's something I hope you never question.",
    "How deeply I love you.",
    "Thank you...",
    "for every laugh.",
    "for every hug.",
    "for every kiss.",
    "for every random bike ride.",
    "for every memory we've made together.",
    "Looking back...",
    "Look how beautiful our little story already is.",
    "",
    "I am so in love with you.",
    "(eyes full of water)",
    "",
    "You once told me I was the soul of this relationship.",
    "I don't know if that's true...",
    "But I do know this.",
    "You're the heart of mine.",
    "",
    "Two months down.",
    "Every day after this...",
    "I'll keep choosing you.",
    "",
    "P.S. I love you ❤️"
];


/* -------------------------------------------------------------------------- */
/*                                  NOTIFY                                     */
/* -------------------------------------------------------------------------- */
/*
| When she reaches the end and taps the final button, you can get a free
| private phone ping (no accounts, no numbers).
|
| HOW TO RECEIVE IT:
|   1. Install the "ntfy" app (iOS / Android) — or just open ntfy.sh in a browser.
|   2. Subscribe to the exact topic name below.
|   3. Change "topic" to something private only you know.
|
| Set enabled:false if you don't want this at all.
*/
const NOTIFY = {
    enabled: true,
    topic: "our-story-pradeep-x7q2b9",
    message: "She reached the end of Our Story 💗"
};


/* -------------------------------------------------------------------------- */
/*                                  EXPORTS                                    */
/* -------------------------------------------------------------------------- */

window.APP = APP;
window.THEME = THEME;
window.CHAPTER_TITLES = CHAPTER_TITLES;
window.QUIZ = QUIZ;
window.MEMORIES = MEMORIES;
window.KISSES = KISSES;
window.LETTER = LETTER;
window.NOTIFY = NOTIFY;
