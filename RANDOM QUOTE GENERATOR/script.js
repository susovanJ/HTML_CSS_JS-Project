const quotes = [
    "Believe in yourself.",
    "Code is like humor. When you have to explain it, it’s bad.",
    "Dream big. Start small. Act now.",
    "Success is not final, failure is not fatal.",
    "Keep learning, keep growing.",
    "Your only limit is your mind.",
    "Work hard in silence, let success make the noise.",
    "Every day is a new opportunity.",
    "Consistency beats talent.",
    "Push yourself, because no one else will.",
    "Great things take time.",
    "Do something today your future self will thank you for.",
    "Mistakes are proof that you are trying.",
    "Stay focused and never give up.",
    "Small steps lead to big changes.",
    "Believe you can and you're halfway there.",
    "Hard work beats talent when talent doesn’t work hard.",
    "Success starts with self-belief.",
    "Learn. Build. Repeat.",
    "Your mindset shapes your reality.",
    "Don’t wait for opportunity. Create it.",
    "Dream it. Wish it. Do it.",
    "The best time to start is now.",
    "Make progress, not excuses.",
    "Discipline creates freedom.",
    "Turn obstacles into opportunities.",
    "Stay hungry. Stay foolish.",
    "Nothing changes if nothing changes.",
    "Focus on progress, not perfection.",
    "Your future depends on what you do today."
];

const btn = document.querySelector("button");
const quote = document.querySelector("h1");

btn.addEventListener("click",()=>{
    const index = Math.floor(Math.random()*30);
    quote.textContent = quotes[index];
});