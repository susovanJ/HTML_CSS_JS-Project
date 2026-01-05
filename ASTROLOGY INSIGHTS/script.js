const zodiacSigns = [
    "Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"
];

// Based on Date, size 31
const compliments = [
  "You radiate confidence wherever you go.",
  "Your energy lights up every room.",
  "You have a rare and beautiful soul.",
  "Your intuition is incredibly strong.",
  "You inspire others just by being yourself.",
  "You handle challenges with grace.",
  "Your kindness makes the world better.",
  "You are exactly where you need to be.",
  "Your presence brings calm and clarity.",
  "You attract good energy naturally.",
  "Your creativity has no limits.",
  "You are stronger than you realize.",
  "Your smile carries powerful magic.",
  "You are aligned with your true purpose.",
  "Your thoughts shape beautiful realities.",
  "You deserve all the good coming your way.",
  "You grow wiser every single day.",
  "Your confidence is magnetic.",
  "You bring light into dark moments.",
  "You are deeply connected to the universe.",
  "Your patience is your hidden strength.",
  "You handle life with elegance.",
  "You trust your inner voice—and it guides you well.",
  "You attract peace and prosperity.",
  "Your journey is uniquely powerful.",
  "You have a calming, healing energy.",
  "You are becoming your best self.",
  "Your dreams are closer than you think.",
  "You are worthy of love and success.",
  "You shine in your own special way.",
  "Today, the universe is on your side."
];

// size 20
const victimCardCompliments = [
  "You didn’t deserve what happened to you.",
  "Your pain is valid and real.",
  "You are stronger than what tried to break you.",
  "What you survived shows your inner strength.",
  "You are not weak for feeling this way.",
  "Your emotions matter deeply.",
  "You are allowed to heal at your own pace.",
  "You are not defined by your past.",
  "Your story deserves understanding, not judgment.",
  "You showed courage by continuing forward.",
  "It’s okay to feel hurt and still hope.",
  "You are worthy of safety and peace.",
  "Your strength is quieter than you think, but powerful.",
  "You are not alone in this journey.",
  "Healing is not linear, and that’s okay.",
  "You deserve compassion, especially from yourself.",
  "Your scars prove your survival.",
  "You are allowed to rest and recover.",
  "What happened does not define who you are.",
  "You are stronger than the pain you carry."
];

// size is 30
const recommendations = [
  "Take a few deep breaths before making any decision today.",
  "Spend some quiet time with yourself to recharge.",
  "Trust your instincts — they’re guiding you correctly.",
  "Focus on one thing at a time for better clarity.",
  "Drink more water and take care of your body.",
  "Avoid overthinking things that are out of your control.",
  "Do something creative to refresh your mind.",
  "Reach out to someone who makes you feel safe.",
  "Take a short walk to clear your thoughts.",
  "Let go of what no longer serves you.",
  "Be patient with yourself today.",
  "Choose peace over unnecessary conflict.",
  "Listen more closely to your emotions.",
  "Take breaks when you feel overwhelmed.",
  "Focus on progress, not perfection.",
  "Spend time in a calm, comfortable space.",
  "Trust the timing of your life.",
  "Write down what you’re grateful for today.",
  "Avoid negative energy and distractions.",
  "Give yourself permission to rest.",
  "Reconnect with something that brings joy.",
  "Stay open to new possibilities.",
  "Do one small thing that makes you happy.",
  "Let go of expectations that drain you.",
  "Nurture your mental and emotional health.",
  "Choose kindness — for yourself and others.",
  "Step away from stress when you feel overloaded.",
  "Believe in your ability to grow.",
  "Focus on what you can control.",
  "End your day with a positive thought."
];

// size is 20
const predictions = [
  "A positive surprise will come your way soon.",
  "An important decision will bring clarity today.",
  "You will receive good news when you least expect it.",
  "A new opportunity is approaching—stay open.",
  "Your patience will soon be rewarded.",
  "Someone from your past may reconnect with you.",
  "Financial stability is moving closer.",
  "Your hard work is about to pay off.",
  "A peaceful moment will bring valuable insight.",
  "Trust your instincts—they are guiding you right.",
  "A small change will lead to big results.",
  "You may discover a hidden talent within yourself.",
  "A meaningful conversation will shift your perspective.",
  "Good energy surrounds your choices today.",
  "You will overcome a recent challenge.",
  "An exciting idea will spark motivation.",
  "Luck is quietly working in your favor.",
  "A fresh start is closer than you think.",
  "You will gain clarity about an important matter.",
  "Positive transformation is on its way."
];

let form = document.getElementById("astroForm");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const name = document.getElementById("name").value;
    const surname = document.getElementById("surname").value;
    const day = parseInt(document.getElementById("day").value);
    const month = parseInt(document.getElementById("month").value);
    const year = parseInt(document.getElementById("year").value);

    const text = `
        Hi ${name} ${surname},
        Your Zodiac Sign is ${zodiacSigns[month-1]}.
        ${compliments[day-1]}.\n 
        ${victimCardCompliments[year%20]}. 
        ${recommendations[(day*month)%30]}.
        ${predictions[(name.length*surname.length)%20]}
    `

    document.getElementById("result").textContent = text;

});