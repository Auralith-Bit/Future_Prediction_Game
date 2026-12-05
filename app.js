const app = document.getElementById("app");
const toast = document.getElementById("toast");

const QUESTIONS = [
  { q: "You suddenly receive Rs. 1 Crore. What's your first move?", a: ["Buy my dream car", "Open my own company", "Travel around the world", "First, check if it's real"] },
  { q: "Your alarm rings at 5 AM. What happens?", a: ["Wake up like a millionaire", "Snooze for another 5 minutes", "Sleep until 10", "Ask AI to wake me up"] },
  { q: "If you become famous tomorrow, why would it be?", a: ["My business empire", "My viral TikTok video", "My extraordinary talent", "Wrong place, wrong time"] },
  { q: "AI takes over the world. What will you do?", a: ["Become the AI's boss", "Become an AI engineer", "Make AI do my homework", "Befriend the robots"] },
  { q: "Your friends describe you as:", a: ["The future millionaire", "The comedy department", "The intelligent one", "The permanently confused one"] },
  { q: "You get a chance to visit 2027. What's your first question?", a: ["Am I rich yet?", "Did I become famous?", "Are robots doing everything?", "Is life still expensive?"] },
  { q: "Choose your ultimate superpower:", a: ["Predict tomorrow's lottery numbers", "Learn anything in 5 seconds", "Become invisible whenever needed", "Pause time and sleep peacefully"] }
];

const CAREERS = [
  "Future Technology Entrepreneur","AI Innovation Leader","Creative Product Designer","Digital Strategy CEO","Future Content Mogul","Robotics Team Captain",
  "Human-AI Experience Architect","Social Impact Startup Founder","Virtual World Designer","Future Education Pioneer","Smart City Consultant","Next-Gen Game Developer",
  "Cybersecurity Guardian","Future Finance Strategist","Automation Consultant","Independent Invention Artist","Global App Founder","Sustainable Tech Pioneer","Future Media Producer","Legendary Idea Engineer"
];
const TITLES = [
  "THE BILLIONAIRE IN PROGRESS","THE SLEEPING GENIUS","THE AI OVERLORD","THE FUTURE CEO","THE UNEXPECTED LEGEND","THE PROFESSIONAL DREAMER",
  "THE INTERNET SUPERSTAR","THE SECRET MILLIONAIRE","THE ROBOT WHISPERER","THE HUMAN CALCULATOR","THE STARTUP MACHINE","THE FUTURE TECH WIZARD",
  "THE COMEDY KING","THE SILENT STRATEGIST","THE FUTURE GAME CHANGER","THE CLOUD-NATIVE CHAOS MAKER","THE ACCIDENTAL GENIUS","THE HOLOGRAM TROUBLESHOOTER",
  "THE MIDNIGHT INNOVATOR","THE CURIOUS EMPIRE BUILDER","THE SNOOZE-PROOF LEGEND","THE TAB-MULTIPLYING ARCHITECT","THE VIRAL VISIONARY","THE POSITIVE DISRUPTOR",
  "THE HUMAN-FRIENDLY AI BOSS","THE SNACK-FUELED STARTUP HERO","THE GALAXY-SIZED DAYDREAMER","THE QUICK-THINKING QUARTERBACK","THE FRIENDSHIP TECHNOMANCER","THE 2027 WILD CARD"
];
const PERSONALITIES = [
  "Creative Risk Taker","Certified Fun Engine","Curious Supercomputer","Chill Strategist","Chaos with a Deadline","Friendly Problem Solver","Bold Experimenter",
  "Quiet Confidence Collector","Optimistic Plot-Twist Generator","Data-Driven Dreamer","Social Energy Architect","Impossible Question Champion","Calm Crisis Navigator",
  "Inventive Late Bloomer","Warm-Hearted Strategist","Curiosity-Fueled Explorer","Deadline-Proof Creator","Cheerful Tactician","Thoughtful Rebel","Playful Perfectionist"
];
const TECH_ROLES = [
  "AI Innovation Leader","Robot Operations Manager","Future App Architect","Human-AI Collaboration Coach","Chief Meme Technologist","Virtual Reality Storyteller",
  "Automation Idea Designer","Smart Product Strategist","Digital Safety Specialist","Future Interface Pioneer","AI Training Companion","Code Adventure Guide",
  "Technology Ethics Navigator","Robotics Team Captain","Cloud Experience Builder","Data Adventure Captain","Invention Lab Director","Future Gadget Curator",
  "Cyber Wizard","Human-Centered Tech Mentor"
];
const POWERS = [
  "Turning crazy ideas into real products","Learning any skill in three coffee breaks","Finding a shortcut in every situation","Making boring meetings immediately entertaining",
  "Negotiating successfully with machines","Spotting opportunities before notifications do","Turning mistakes into viral lessons","Making a team believe it can win",
  "Reading a room in exactly one second","Inventing solutions from ordinary objects","Finding the funny truth in serious problems","Restarting confidence with one speech",
  "Remembering every useful idea","Making technology feel friendly","Calming chaos with a whiteboard","Explaining complex things simply","Starting conversations anywhere",
  "Finishing important tasks five minutes before panic","Transforming procrastination into suspense","Building a plan while everyone is still looking for the charger"
];
const WEAKNESSES = [
  "Procrastination.exe has stopped responding","Your brain has 100 tabs open and none are responding","You can plan a billion-dollar company but cannot plan breakfast",
  "Your alarm clock has officially resigned","Every notification is a tiny emergency","You keep 12 snacks within launch range","The snooze button considers you a loyal customer",
  "Your folder named Final_Final is never final","You have ideas for every problem except replying to messages","Charging cables and you are in a complicated relationship",
  "You say five minutes, the universe hears an hour","You can remember internet jokes but lose your keys","Your to-do list needs its own to-do list","You approve every side quest",
  "Your perfect plan gets delayed by a very attractive snack","You underestimate the final 10 percent of every task","You own three planners and keep them in a safe place",
  "You can fix a laptop, but your shoes remain undefeated","Your future meeting starts when you find the meeting link","You spend 40 minutes naming a file"
];
WEAKNESSES.push(...[
  "You schedule ambition and then cancel it for sleep","Your confidence buffer is low on Mondays","You become an expert in the rulebook during the last level","Your bravery is strongest after Wi-Fi disconnects",
  "You cannot walk past an interesting unknown button","You plan your outfit and forget to plan your homework","Your camera roll contains 400 future ideas","You begin every project with the perfect title",
  "You think a new notebook will solve everything","You keep important dates in three places and remember none","You own a charger for every universe except this one",
  "You respond to mystery packages faster than deadlines","You are excellent at starting tomorrow","Your bag contains six emergencies and no pen","You have never met a shortcut you did not trust immediately",
  "You need one more tutorial before the tutorial","Your calendar is optimistic with a capital O","You hide from spoilers and find them in your own predictions",
  "Your alarm has filed a harassment complaint","You explain a 10-minute job in a 30-minute meeting","Your shopping cart has a serious career",
  "You can remember every meme but no password","You begin work after arranging the workspace perfectly","Your future self keeps leaving messages for present you",
  "You save the best snack for later, then forget later","You call it research when it is an unplanned adventure","Your morning speech appears only after lunch",
  "You give every plan a backup plan and then lose both","You know the answer; the answer is just loading","You have maximum focus for the least important detail",
  "You open 20 tabs to remember one thing","You believe every task becomes easier after one more song"
]);
const FRIENDS = [
  "The friend everyone calls for advice","The group chat's unofficial comedian","The planner who somehow arrives last","The loyal operator behind every big idea",
  "The calm friend who already has a backup exit","The first person to say, 'What if we actually try?'","The teammate who makes impossible plans sound reasonable",
  "The friend who remembers every birthday and every password","The generous idea multiplier","The friend who arrives with snacks and solutions",
  "The social glue of the entire group","The friend who turns awkward moments into stories","The honest coach with a funny delivery","The dependable person behind the scenes",
  "The friend who organizes the chaos","The spontaneous adventure specialist","The person everyone trusts with the secret plan","The listener who asks surprisingly good questions",
  "The motivational speaker of the group chat","The friend who knows exactly when to take it seriously"
];
const ACHIEVEMENTS = [
  "Launching a product people actually use","Starting a million-rupee movement","Teaching an AI to respect bedtime","Turning a viral moment into a real career",
  "Solving a problem your whole town thought was normal","Building a startup from a whiteboard doodle","Creating an invention that makes life easier","Leading a brilliant team project",
  "Making something from nothing and making it popular","Winning a future award you did not know existed","Helping 100 people with one creative idea","Designing a gadget everybody wants to borrow",
  "Creating the most useful app in your friend group","Turning a hobby into a respected career","Building a robot that understands snacks","Writing a speech people remember",
  "Launching a global challenge with a positive mission","Becoming the expert people call first","Making technology more human","Creating a future landmark from an impossible dream"
];
const MONEY_PREDICTIONS = [
  "Millionaire potential, with excellent Wi-Fi","Your wallet becomes famous, and your shopping habits become influential","Financially bright; your future desk has a gold stapler",
  "Your bank account grows faster than your unread notifications","Comfortably successful, with one suspiciously expensive hoodie","Your future wallet needs a tiny security guard",
  "A smart investment streak, plus exactly enough snack money","Rich in opportunity and occasionally in rupees","Prosperity follows your ideas into very useful places",
  "You become successful, but not too proud to use discount codes","A portfolio with ambition and a small emergency pizza fund","Money starts respecting your decisions",
  "The bank opens a special folder named Future Legend","Your money is organized by 2027, unlike your downloads","Financial growth with reasonable levels of chaos",
  "You earn from work people genuinely enjoy","A stable future and one extremely suspicious treasure chest","Prosperity arrives after a surprisingly sensible decision",
  "You become wealthy in skills, success and well-timed snacks","Your future account sends you congratulations"
];
const FUTURE_LIVES = [
  "A surprising opportunity arrives disguised as an ordinary Tuesday","By 2027, a calendar invite changes your whole week","You discover a dream has been waiting politely in your notifications",
  "A small brave idea becomes your biggest headline","The future rewards your consistency, creativity and good snacks","A pet robot becomes your least punctual coworker",
  "Your 2027 includes one impossible shortcut and a long story","An old idea returns as a new invention","You become known for turning chaos into something useful",
  "A future trip begins with a package, a password and no instructions","You are offered a dream project at the most unexpected hour","A simple phone call creates your biggest plot twist",
  "Your future office has a view and a very dramatic coffee machine","You accidentally start a trend that becomes a community","Your biggest surprise arrives with excellent timing",
  "By 2027, you have a success story and three backup chargers","A challenge becomes your favorite story from the future","You find your name on a project that makes people smile",
  "Your life gets bigger, but your curiosity stays in charge","The future is bright, busy and professionally weird"
];
const FAME_PREDICTIONS = [
  "Famous for the idea, not for the dramatic launch video","Internet popularity arrives after one genuinely useful post","People recognize you for your kindness and excellent timing",
  "A niche community crowns you its favorite problem-solver","Your name trends locally, then becomes an office legend","Celebrity status comes with zero paparazzi and many interviews",
  "You become a quiet superstar with a very noisy fan group","A short clip makes you famous; your explanation makes you memorable","People follow you for ideas and stay for the jokes",
  "Your future fans request an autograph and a debugging session","A global audience discovers your unusual talent","You become popular for starting positive challenges",
  "Your fan club is small, brilliant and slightly competitive","A viral moment opens the door to serious work","People remember you as the creator who kept things human",
  "You become a respected name in a field that did not exist yet","Your story inspires a headline and an excellent school project","Popularity appears, but your free time remains protected",
  "You are famous in the one place that matters to your dream","A future interview asks how you stayed surprisingly humble"
];
const FUTURE_EVENTS = [
  "A mysterious package contains the missing piece of your dream","You receive a call from someone who saw your hidden potential","A lost design becomes the idea of the year",
  "Your future self sends a reminder with excellent timing","A robot confuses you with a manager and starts listening","A one-minute conversation unlocks a month of progress",
  "An old friend introduces you to an unexpected opportunity","Your app accidentally gets featured on the morning news","A forgotten school project becomes a useful invention",
  "A dream interview turns into a spontaneous collaboration","Your biggest rival becomes your funniest teammate","A lightning strike makes a dramatic but harmless photo",
  "You find a note that describes a project you have not started yet","A machine learns your exact coffee preference","A community vote chooses your idea to lead the future",
  "A canceled plan creates your best discovery","You get invited to a secret test of impossible-looking technology","A surprise award arrives for work you considered ordinary",
  "Your future name appears in a magazine at a wonderfully awkward moment","A 2027 hologram interrupts your most serious meeting"
];
const ROASTS = [
  "Your future is bright, but your alarm clock has submitted its resignation","Your future plans are excellent; your starting time needs supervision","The future has work for you, but your 47 open tabs object",
  "You are built for 2027, yet 2026 is still waiting for you to find your charger","A billionaire future looks good on you; remembering breakfast looks optional",
  "You can solve the world, then spend 20 minutes choosing a username","Your ambition is international, while your response time is on holiday",
  "Your future team has confidence in you. Your snooze button has more confidence","The future is ready for your genius. Please finish loading",
  "You planned an empire, but your breakfast has planned an escape","Your phone knows all your passwords because your brain has declined responsibility",
  "You were born for the future, with a backup plan for every distraction","Your focus is incredible when no notification exists",
  "You keep a billion ideas in your head and one important key in the fridge","Your future assistant has requested a performance meeting",
  "You can predict tomorrow, except your own wake-up time","Your laptop battery lasts longer without drama",
  "You set a five-minute goal and accidentally invented a mini series","Your future is legendary, but your search history is highly confidential",
  "You are one tab away from becoming unstoppable","Your plans have plans to have plans","Your calendar is booked; your memory is on vacation",
  "You could lead a revolution, but first the Wi-Fi has to cooperate","Your future success is loading behind three surprise snack breaks",
  "You look at the puzzle and the puzzle asks for an extension","Your future self has 100 reminders named Remember Me","Your productivity arrives dramatically after the deadline",
  "You begin every task with a heroic new playlist","Your charger follows you like a disappointed relative","Your future inbox has already prepared a motivational speech"
];
const MESSAGES = [
  "Hello from 2027! We are successful. Please stop wasting time!","Congratulations! You achieved the dream. Now reply to your pending messages",
  "The future is amazing. Just remember where you kept the charger","Future you is proud, slightly tired and very impressed",
  "Keep going. We needed every brave mistake to reach here","The best decision was not waiting for perfect conditions",
  "We made it. The next step is smaller than it looks","You are doing better than the 2026 version of the plan",
  "Trust the strange idea. We used it twice","Do not compare your loading bar with somebody else's highlight reel",
  "The dream became real because you kept updating it","Present you has better timing than I gave you credit for",
  "Keep the curious one. That part is permanently in demand","Take the opportunity, even if it arrives in casual clothes",
  "We still laugh about the beginning. It looked much smaller","Success is here, and there is still room for snacks",
  "No shortcut. Just a funny number of small courageous steps","The impossible plan worked after it stopped being impossible",
  "Send the message. Launch the idea. Charge the laptop","We are not famous everywhere, only where it matters",
  "Your future self says: close one tab and open one door","The alarm clock won then, but we won later",
  "Do not forget the friends who made the journey less serious","Keep building. Your 2027 has enjoyed the progress",
  "That risk looked huge because you were standing at the beginning","Your biggest opportunity was hidden inside an embarrassing first attempt",
  "We reached 2027. The future has decent Wi-Fi","The plan changed. The purpose stayed strong",
  "Be proud of the restart. It was not a failure, it was software","You are not late. You were updating for this moment",
  "The dream is waiting, and it brought coffee","We won the future by choosing the next sensible step",
  "Your 2027 self has one request: keep having strange ideas","The breakthrough was nice. The team was nicer",
  "Remember why you started, then finish for yourself","Your profile is verified: Future Legend in development",
  "A little courage still beats a perfect plan","We did it without becoming ordinary","Reply to the message. It unlocks the adventure",
  "The world needs the useful, funny version of your idea","Your backup plan became the main plan and did wonderfully",
  "No need to prove everything today","The future remembers every small brave choice",
  "Keep moving. Even legends need a search bar","We are successful, but we still forget where we put keys",
  "The impossible deadline became an excellent story","Your future self recommends more sleep and exactly one more attempt",
  "The dream grew up while you were busy learning","You built something real. We are impressed",
  "Do not stop after the first audience applauds","Our 2027 is ready. Yours is one decision away",
  "Keep your humor. It is part of the technology","The future team is assembled. Your seat is ready"
];
const LUCKY_TECH = ["AI Copilot","Quantum Notepad","Smart Hologram","Cloud Accelerator","Robot Sidekick","Mood-Reading Headphones","Idea Scanner","Teleportation Bookmark","Future Whiteboard","Pocket Supercomputer"];

let state = {
  screen: "welcome",
  name: "",
  age: "",
  qIndex: 0,
  answers: [],
  selected: null,
  result: null,
  battle: null,
  mode: localStorage.getItem("auralithMode") || "classic",
  theme: localStorage.getItem("auralithTheme") || "light",
  answerTimes: [],
  streak: 0,
  bestStreak: 0,
  sound: localStorage.getItem("auralithSound") !== "off"
};

let questionTimer;
let questionStartedAt = 0;

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("auralithTheme", theme);
  const button = document.getElementById("themeBtn");
  if (button) {
    button.innerHTML = theme === "light"
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/></svg>';
    button.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  }
}

applyTheme(state.theme);

let inactivityTimer;
let attractTimer;
let attractIndex = 0;
const ATTRACT = ["WHAT DOES THE CRYSTAL CORE SEE?", "ARE YOU THE NEXT MILLIONAIRE?", "YOUR FRIEND'S FUTURE IS WAITING!", "COME AND DISCOVER YOUR 2027!"];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}

function icon(name) {
  const icons = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>',
    target: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="m15 9 6-6m-3 0h3v3"/></svg>',
    battle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6 4-4 4 4-4 4M4 20l10-10m-7 7-2-2m12-9 2-2M2 22l4-1 7-7-3-3-7 7-1 4Z"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg>',
    save: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h13l3 3v15H4V3Zm4 0v6h8V3M8 21v-7h8v7"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21h8m-4-4v4M7 4h10v4a5 5 0 0 1-10 0V4Zm0 2H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4"/></svg>',
    secret: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></svg>'
  };
  return icons[name] || "";
}

function toastMessage(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function resetInactivity() {
  clearTimeout(inactivityTimer);
  inactivityTimer = setTimeout(() => {
    if (state.screen !== "welcome") goWelcome();
  }, 90000);
}
document.addEventListener("pointerdown", resetInactivity);
document.addEventListener("keydown", resetInactivity);

function hashAnswers(name, answers) {
  let seed = name.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  answers.forEach((a, i) => seed = seed * 31 + a * (i + 7));
  return Math.abs(seed);
}

function pick(list, seed, offset = 0) {
  return list[(seed + offset) % list.length];
}

function makePrediction(name, age, answers) {
  const runNonce = Number(sessionStorage.getItem("auralithRunNonce") || 0);
  const seed = (hashAnswers(name.toUpperCase(), answers) + runNonce * 7919) % 1000000007;
  const score = 35 + ((seed * 7 + answers.reduce((a, b) => a + b, 0) * 11) % 66);
  const recent = JSON.parse(sessionStorage.getItem("auralithRecentResults") || "[]");
  function uniquePick(list, offset, category) {
    const start = (seed + offset * 37 + answers[offset % 7] * 13) % list.length;
    for (let i = 0; i < list.length; i++) {
      const value = list[(start + i) % list.length];
      if (!recent.some(r => r[category] === value)) return value;
    }
    return list[start];
  }
  const title = uniquePick(TITLES, 1, "title");
  const career = uniquePick(CAREERS, answers[0] + 2, "career");
  const money = uniquePick(MONEY_PREDICTIONS, answers[0] + answers[5] + 3, "money");
  const personality = uniquePick(PERSONALITIES, answers[4] + 4, "personality");
  const technology = uniquePick(TECH_ROLES, answers[3] + 5, "technology");
  const power = uniquePick(POWERS, answers[6] + 6, "power");
  const weakness = uniquePick(WEAKNESSES, answers[1] + 7, "weakness");
  const friendship = uniquePick(FRIENDS, answers[4] + 8, "friendship");
  const achievement = uniquePick(ACHIEVEMENTS, answers[2] + 9, "achievement");
  const luckyTech = uniquePick(LUCKY_TECH, answers[5] + 10, "luckyTech");
  const future = uniquePick(FUTURE_LIVES, answers[5] + 11, "future");
  const fame = uniquePick(FAME_PREDICTIONS, answers[2] + 12, "fame");
  const surprise = uniquePick(FUTURE_EVENTS, answers[3] + 13, "surprise");
  const roast = uniquePick(ROASTS, answers[1] + 14, "roast");
  const message = uniquePick(MESSAGES, answers[6] + 15, "message");
  const successLabel = score >= 90 ? "Future Legend" : score >= 75 ? "Rising Superstar" : score >= 50 ? "Potential Loading" : score >= 25 ? "Unexpected Character" : "Future Still Buffering";
  return { name, age, title, career, money, personality, technology, power, weakness, friendship, achievement, luckyTech, future, fame, score, successLabel, surprise, roast, message };
}

function machineOrb() {
  return `<div class="machine-glow"></div><div class="machine"><div class="ring"></div><div class="ring two"></div><div class="core"></div><span class="machine-label">AURALITH CRYSTAL CORE</span></div>`;
}

function render() {
  document.querySelectorAll("#soundBtn").forEach(btn => btn.classList.toggle("active", state.sound));
  document.getElementById("soundBtn").innerHTML = state.sound ? icon("target") : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Zm5 4 6 6m0-6-6 6"/></svg>';
  if (state.screen === "welcome") welcome();
  if (state.screen === "register") register();
  if (state.screen === "quiz") quiz();
  if (state.screen === "scan") scanning();
  if (state.screen === "result") result();
  if (state.screen === "battle") battleScreen();
  if (state.screen === "hall") hall();
  resetInactivity();
}

function goWelcome() {
  state.screen = "welcome";
  clearInterval(attractTimer);
  render();
  attractTimer = setInterval(() => {
    const el = document.querySelector(".attract-message");
    if (el) {
      attractIndex = (attractIndex + 1) % ATTRACT.length;
      el.style.opacity = "0";
      setTimeout(() => { el.textContent = ATTRACT[attractIndex]; el.style.opacity = "1"; }, 220);
    }
  }, 2800);
}

function welcome() {
  app.innerHTML = `<section class="screen hero">
    <div>
      <div class="eyebrow">Auralith Bit · Fortune Teller</div>
      <h1>WHAT DOES YOUR <span>FUTURE</span> LOOK LIKE?</h1>
      <p class="hero-sub"><strong>YOUR 2027 FORTUNE IS WAITING!</strong><br>Millionaire? Tech Genius? CEO? Internet Superstar?<br>Answer seven silly questions and let the crystal core reveal a just-for-fun future.</p>
      <button class="cta" id="startBtn"><span>UNLOCK MY FUTURE</span>${icon("arrow")}</button>
      <div class="powered">POWERED BY AURALITH BIT</div>
      <div class="tiny-note"><span class="attract-message">${ATTRACT[0]}</span> · Entertainment only</div>
    </div>
    <div class="machine-wrap">${machineOrb()}</div>
  </section>`;
  document.getElementById("startBtn").onclick = register;
}

function register() {
  state.screen = "register";
  app.innerHTML = `<section class="screen panel registration">
    <div class="eyebrow">New Visitor</div>
    <h2>Enter the prediction zone</h2>
    <p>A few details, seven questions, one unexpected future.</p>
    <div class="field"><label for="nameInput">PLAYER NAME *</label><input id="nameInput" maxlength="24" autocomplete="off" placeholder="Type your name" /></div>
    <div class="field"><label>AGE GROUP *</label><div class="age-grid">
      ${["Under 15","15–18","19–25","26–35","36+"].map(age => `<button class="age-option" type="button" aria-pressed="false" data-age="${age}">${age}</button>`).join("")}
    </div></div>
    <div class="field"><label>PLAY MODE</label><div class="mode-grid">
      ${[{id:"relaxed",name:"Relaxed",detail:"No timer"},{id:"classic",name:"Classic",detail:"Balanced pace"},{id:"quick",name:"Quick",detail:"12 sec / question"}].map(mode => `<button class="mode-option ${state.mode === mode.id ? "selected" : ""}" type="button" aria-pressed="${state.mode === mode.id}" data-mode="${mode.id}"><strong>${mode.name}</strong><small>${mode.detail}</small></button>`).join("")}
    </div></div>
    <p class="form-error" id="formError"></p>
    <button class="cta" id="gameStartBtn" style="width:100%">START GAME →</button>
  </section>`;
  const input = document.getElementById("nameInput");
  input.focus();
  document.querySelectorAll(".age-option").forEach(btn => btn.onclick = () => {
    document.querySelectorAll(".age-option").forEach(b => {
      b.classList.remove("selected");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("selected");
    btn.setAttribute("aria-pressed", "true");
    state.age = btn.dataset.age;
    updateRegistrationReady();
  });
  document.querySelectorAll(".mode-option").forEach(btn => btn.onclick = () => {
    document.querySelectorAll(".mode-option").forEach(b => {
      b.classList.remove("selected");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("selected");
    btn.setAttribute("aria-pressed", "true");
    state.mode = btn.dataset.mode;
    localStorage.setItem("auralithMode", state.mode);
  });
  const startButton = document.getElementById("gameStartBtn");
  const updateRegistrationReady = () => {
    const ready = input.value.trim().length > 0 && Boolean(state.age);
    startButton.disabled = !ready;
    startButton.classList.toggle("ready", ready);
  };
  input.addEventListener("input", updateRegistrationReady);
  updateRegistrationReady();
  startButton.onclick = () => {
    state.name = input.value.trim();
    if (!state.name) { document.getElementById("formError").textContent = "Please enter your name."; input.focus(); return; }
    if (!state.age) { document.getElementById("formError").textContent = "Please select an age group."; return; }
    state.qIndex = 0; state.answers = []; state.selected = null; state.answerTimes = []; state.streak = 0; state.bestStreak = 0;
    quiz();
  };
  state.screen = "register";
}

function shuffledQuestionData(index) {
  const seed = Date.now() + index * 97 + state.name.length * 13;
  const source = QUESTIONS[index];
  const pair = source.a.map((text, original) => ({ text, original }));
  let current = pair;
  for (let i = current.length - 1; i > 0; i--) {
    const j = (seed + i * 19) % (i + 1);
    [current[i], current[j]] = [current[j], current[i]];
  }
  return { q: source.q, pair: current };
}

function quiz() {
  state.screen = "quiz";
  const data = shuffledQuestionData(state.qIndex);
  const letters = ["A","B","C","D"];
  app.innerHTML = `<section class="screen quiz">
    <div class="quiz-head"><div><span class="question-count">QUESTION ${state.qIndex + 1} / 7</span><span class="mode-badge">${state.mode.toUpperCase()}</span></div><div class="progress">${Array.from({length:7},(_,i)=>`<i class="${i<=state.qIndex?'done':''}"></i>`).join("")}</div></div>
    <div class="panel quiz-card"><div class="eyebrow">Future Analysis</div><h2>${escapeHtml(data.q)}</h2>
      <div class="answer-grid">${data.pair.map((item,i)=>`<button class="answer" type="button" aria-pressed="false" data-original="${item.original}"><span class="answer-letter">${letters[i]}</span><span>${escapeHtml(item.text)}</span></button>`).join("")}</div>
      <div class="quiz-foot"><div class="quiz-status"><span id="quizTimer">${state.mode === "quick" ? "12s" : "No timer"}</span><span id="streakCount">Best streak: ${state.bestStreak}</span></div><button class="next-btn" id="nextBtn" disabled>${state.qIndex===6?"ANALYZE FUTURE":"NEXT QUESTION"} →</button></div>
    </div>
  </section>`;
  clearInterval(questionTimer);
  questionStartedAt = Date.now();
  if (state.mode === "quick") {
    let seconds = 12;
    questionTimer = setInterval(() => {
      seconds--;
      const timer = document.getElementById("quizTimer");
      if (timer) timer.textContent = `${seconds}s`;
      if (seconds <= 0) {
        clearInterval(questionTimer);
        if (state.selected === null) {
          state.selected = 0;
          const first = document.querySelector(".answer");
          if (first) {
            first.click();
            setTimeout(() => document.getElementById("nextBtn")?.click(), 180);
          }
        }
      }
    }, 1000);
  }
  document.querySelectorAll(".answer").forEach(btn => btn.onclick = () => {
    document.querySelectorAll(".answer").forEach(b => {
      b.classList.remove("selected");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("selected");
    btn.setAttribute("aria-pressed", "true");
    state.selected = Number(btn.dataset.original);
    const nextBtn = document.getElementById("nextBtn");
    nextBtn.disabled = false;
    nextBtn.classList.add("ready");
    nextBtn.textContent = state.qIndex === 6 ? "ANALYZE FUTURE" : "NEXT QUESTION";
    playTone(440, .04);
  });
  document.getElementById("nextBtn").onclick = () => {
    if (state.selected === null) return;
    clearInterval(questionTimer);
    state.answerTimes.push((Date.now() - questionStartedAt) / 1000);
    state.answers.push(state.selected);
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.selected = null;
    if (state.qIndex < 6) { state.qIndex++; quiz(); }
    else beginScan();
  };
}

function beginScan() {
  const nonce = Number(sessionStorage.getItem("auralithRunNonce") || 0) + 1;
  sessionStorage.setItem("auralithRunNonce", String(nonce));
  state.result = makePrediction(state.name, state.age, state.answers);
  state.screen = "scan";
  let count = 5;
  app.innerHTML = `<section class="screen scanning"><div class="scan-visual"><div class="scanner"></div><div class="scan-number" id="scanNumber">${count}</div></div><h2 id="scanTitle">Analyzing your future...</h2><p id="scanStatus">Reading response patterns</p></section>`;
  playTone(220, .12);
  const statuses = ["Reading response patterns","Mapping personality frequencies","Calculating success probability","Preparing 2027 forecast","Future identity unlocked"];
  let statusIndex = 0;
  const timer = setInterval(() => {
    count--;
    statusIndex++;
    document.getElementById("scanNumber").textContent = count > 0 ? count : "100";
    document.getElementById("scanTitle").textContent = count > 0 ? "Analyzing your future..." : "Prediction complete!";
    document.getElementById("scanStatus").textContent = statuses[Math.min(statusIndex, statuses.length-1)];
    if (state.sound) playTone(220 + statusIndex * 55, .05);
    if (count <= 0) { clearInterval(timer); setTimeout(result, 650); }
  }, 1000);
}

function result() {
  state.screen = "result";
  const r = state.result;
  const recent = JSON.parse(sessionStorage.getItem("auralithRecentResults") || "[]");
  if (!recent.some(item => item.title === r.title && item.career === r.career && item.weakness === r.weakness && item.message === r.message)) {
    recent.push(r);
    sessionStorage.setItem("auralithRecentResults", JSON.stringify(recent.slice(-12)));
  }
  const photo = createFuturePhoto(r);
  r.photo = photo;
  app.innerHTML = `<section class="screen result-wrap">
    <div class="result-head"><div><div class="eyebrow">Your just-for-fun fortune</div><h1><span>${escapeHtml(r.name)}</span>, the crystal core sees...</h1></div><div class="score-ring" style="--score:${r.score}%"><strong>${r.score}</strong><small>FORTUNE</small></div></div>
    <div class="report">
      <div class="fortune-card"><span class="id-label">THE BIG REVEAL · 2027</span><h2>${escapeHtml(r.future)}</h2><p>A playful peek at one possible future. Your real future is yours to make.</p></div>
      <div class="identity-card"><span class="id-label">YOUR FUTURE IDENTITY</span><h2><span class="title-mark">${icon("trophy")}</span>${escapeHtml(r.title)}</h2><div class="id-grid"><div><span>CAREER</span><strong>${escapeHtml(r.career)}</strong></div><div><span>MONEY</span><strong>${escapeHtml(r.money)}</strong></div><div><span>SUCCESS LABEL</span><strong>${escapeHtml(r.successLabel)}</strong></div><div><span>LUCKY TECHNOLOGY</span><strong>${escapeHtml(r.luckyTech)}</strong></div></div></div>
      <div class="future-photo"><img src="${photo}" alt="Illustrated future portrait of ${escapeHtml(r.name)}"><span>FUTURE PORTRAIT · 2027</span></div>
      <details class="fortune-extras"><summary>Peek behind the crystal ball <span>More silly details, stats &amp; your 2027 roadmap</span></summary><div class="fortune-extra-content"><div class="detail-card">
        <div class="detail"><span>PERSONALITY</span><strong>${escapeHtml(r.personality)}</strong></div><div class="detail"><span>TECH ROLE</span><strong>${escapeHtml(r.technology)}</strong></div>
        <div class="detail"><span>HIDDEN SUPERPOWER</span><strong>${escapeHtml(r.power)}</strong></div><div class="detail"><span>FUNNY WEAKNESS</span><strong>${escapeHtml(r.weakness)}</strong></div>
        <div class="detail"><span>FRIENDSHIP</span><strong>${escapeHtml(r.friendship)}</strong></div><div class="detail"><span>BIGGEST ACHIEVEMENT</span><strong>${escapeHtml(r.achievement)}</strong></div>
        <div class="detail"><span>FAME & POPULARITY</span><strong>${escapeHtml(r.fame)}</strong></div>
      </div>
      <div class="message-card"><div><small>MESSAGE FROM YOUR 2027 SELF</small><p>"${escapeHtml(r.message)}"</p></div><span class="card-arrow">${icon("arrow")}</span></div>
      <div class="stats-strip"><div><span>PLAY MODE</span><strong>${state.mode.toUpperCase()}</strong></div><div><span>QUESTIONS</span><strong>7 / 7</strong></div><div><span>AVG. RESPONSE</span><strong>${state.answerTimes.length ? (state.answerTimes.reduce((a,b)=>a+b,0)/state.answerTimes.length).toFixed(1)+"s" : "--"}</strong></div><div><span>BEST STREAK</span><strong>${state.bestStreak}</strong></div></div>
      <div class="future-roadmap"><div class="roadmap-head"><div><span class="id-label">WHAT HAPPENS NEXT</span><h2>Your 2027 roadmap</h2></div><span class="roadmap-status">Prediction timeline</span></div><div class="roadmap-grid">
        <article><span class="roadmap-year">Q1</span><div><small>CAREER MOVE</small><strong>${escapeHtml(r.career)}</strong><p>You step into a role that matches your strongest ideas.</p></div></article>
        <article><span class="roadmap-year">Q2</span><div><small>FIRST BREAKTHROUGH</small><strong>${escapeHtml(r.achievement)}</strong><p>This becomes the milestone people begin to notice.</p></div></article>
        <article><span class="roadmap-year">Q3</span><div><small>PUBLIC MOMENT</small><strong>${escapeHtml(r.fame)}</strong><p>Your work reaches a wider audience and opens new doors.</p></div></article>
        <article><span class="roadmap-year">Q4</span><div><small>FUTURE PLOT TWIST</small><strong>${escapeHtml(r.surprise)}</strong><p>This unexpected event could reshape the entire plan.</p></div></article>
      </div></div>
      <div class="secret-card" id="secretCard"><button id="secretBtn">${icon("secret")}<span>REVEAL YOUR SECRET 2027 FUTURE</span></button></div></div></details>
    </div>
    <div class="result-actions"><button class="cta secondary" id="battleBtn">${icon("battle")}<span>Friends Battle</span></button><button class="cta secondary" id="roastBtn">${icon("target")}<span>Roast Me</span></button><button class="cta" id="downloadBtn">${icon("save")}<span>SAVE ID CARD</span></button><button class="cta" id="againBtn">${icon("refresh")}<span>PLAY AGAIN</span></button></div>
    <p class="tiny-note" style="text-align:center">A fictional fortune generated from your answers for entertainment. No crystal ball (or AI) can know your future.</p>
  </section>`;
  document.getElementById("secretBtn").onclick = () => {
    const card = document.getElementById("secretCard");
    card.classList.add("revealed");
    card.innerHTML = `<div>${icon("secret")}<span>SECRET 2027 REVEAL</span><strong>${escapeHtml(r.surprise)}</strong></div>`;
  };
  document.getElementById("battleBtn").onclick = battleScreen;
  document.getElementById("roastBtn").onclick = () => toastMessage(r.roast);
  document.getElementById("downloadBtn").onclick = () => downloadCard(r);
  document.getElementById("againBtn").onclick = goWelcome;
}

function battleScreen() {
  state.screen = "battle";
  app.innerHTML = `<section class="screen panel battle"><div class="eyebrow">Friends Future Battle</div><h2>Who owns 2027?</h2><div id="battleForm"><div class="battle-players">
      <div class="field"><label>FRIEND 1 NAME</label><input id="p1" maxlength="24" placeholder="First player" value="${escapeHtml(state.name || "")}" /></div><div class="versus">VS</div>
      <div class="field"><label>FRIEND 2 NAME</label><input id="p2" maxlength="24" placeholder="Second player" /></div></div><p class="form-error" id="battleError"></p><div class="battle-actions"><button class="cta secondary" id="battleBack">BACK</button><button class="cta" id="fightBtn">${icon("battle")}<span>COMPARE FUTURES</span></button></div></div><div id="battleOutput"></div></section>`;
  document.getElementById("battleBack").onclick = () => state.result ? result() : goWelcome();
  document.getElementById("fightBtn").onclick = () => {
    const p1 = document.getElementById("p1").value.trim();
    const p2 = document.getElementById("p2").value.trim();
    if (!p1 || !p2) { document.getElementById("battleError").textContent = "Enter both names."; return; }
    const a1 = state.answers.length === 7 ? state.answers : [0,1,2,3,4,5,6];
    const a2 = [ (a1[0]+1)%4, (a1[1]+2)%4, (a1[2]+3)%4, (a1[3]+1)%4, (a1[4]+2)%4, (a1[5]+3)%4, (a1[6]+1)%4 ];
    const r1 = makePrediction(p1, "", a1);
    const r2 = makePrediction(p2, "", a2);
    const winner = r1.score >= r2.score ? r1 : r2;
    document.getElementById("battleForm").style.display = "none";
    document.getElementById("battleOutput").innerHTML = `<div class="battle-result"><div class="winner">${icon("trophy")}<span>${escapeHtml(winner.name)} wins 2027!</span></div><div class="battle-score-grid">
      ${battlePlayer(r1)}${battlePlayer(r2)}</div><p style="color:#8d9bb8">Winner is selected from a fictional future score—glory guaranteed, actual wealth optional.</p><div class="battle-actions" style="justify-content:center"><button class="cta secondary" id="battleAgain">NEW BATTLE</button><button class="cta" id="battleHome">EXIT</button></div></div>`;
    document.getElementById("battleAgain").onclick = battleScreen;
    document.getElementById("battleHome").onclick = () => state.result ? result() : goWelcome();
  };
}

function battlePlayer(r) {
  return `<div class="battle-score"><strong>${escapeHtml(r.name)}</strong><div style="color:#65d8eb;font-size:28px;margin:8px">${r.score}/100</div><small>${escapeHtml(r.title)}</small><br><small>${escapeHtml(r.career)}</small><br><small>${escapeHtml(r.personality)}</small></div>`;
}

function createFuturePhoto(r) {
  const canvas = document.createElement("canvas");
  canvas.width = 520;
  canvas.height = 300;
  const c = canvas.getContext("2d");
  const seed = hashAnswers(r.name, r.title.split("").map((_, i) => i));
  const backgrounds = ["#26336f","#244f74","#4a356f","#305d67","#603866","#4d4d79"];
  const outfits = ["#67d7ff","#a78bfa","#ff93ba","#66dec2","#ffbe72","#82aaff"];
  const props = ["01","02","03","04","05","06"];
  c.fillStyle = backgrounds[seed % backgrounds.length];
  c.fillRect(0,0,520,300);
  c.fillStyle = "rgba(255,255,255,.06)";
  for (let i = 0; i < 8; i++) c.fillRect(i * 70,0,2,300);
  c.fillStyle = "#f1c8a5";
  c.beginPath(); c.arc(260,118,58,0,Math.PI*2); c.fill();
  c.fillStyle = "#17203c";
  c.beginPath(); c.arc(260,85,58,Math.PI,Math.PI*2); c.fill();
  c.fillStyle = outfits[(seed + r.score) % outfits.length];
  c.beginPath(); c.moveTo(178,300); c.quadraticCurveTo(190,180,260,175); c.quadraticCurveTo(330,180,342,300); c.fill();
  c.fillStyle = "#17203c";
  c.fillRect(245,132,30,5);
  c.beginPath(); c.arc(245,107,5,0,Math.PI*2); c.arc(275,107,5,0,Math.PI*2); c.fill();
  c.strokeStyle = "#17203c"; c.lineWidth = 4;
  c.beginPath();
  if (seed % 3 === 0) c.arc(260,127,22,0,Math.PI);
  else if (seed % 3 === 1) c.arc(260,122,18,.2*Math.PI,.8*Math.PI);
  else c.arc(260,132,15,Math.PI,Math.PI*2);
  c.stroke();
  c.fillStyle = "#fff"; c.font = "bold 24px Arial";
  c.fillText(props[seed % props.length], 100 + (seed % 4) * 75, 95 + (seed % 2) * 70);
  c.fillStyle = "rgba(8,13,34,.72)";
  c.fillRect(0,242,520,58);
  c.fillStyle = "#87dcff"; c.font = "bold 15px Arial";
  c.fillText(r.name.toUpperCase().slice(0,18),24,267);
  c.fillStyle = "#fff"; c.font = "bold 16px Arial";
  c.fillText(r.title.slice(0,34),24,290);
  c.fillStyle = "#a8cfff"; c.font = "11px Arial";
  c.fillText("AURALITH BIT",420,267);
  return canvas.toDataURL("image/png");
}

function hall() {
  state.screen = "hall";
  const rows = JSON.parse(localStorage.getItem("auralithHall") || "[]");
  app.innerHTML = `<section class="screen panel hall"><div class="eyebrow">Exhibition Hall of Fame</div><h2>Top future legends</h2>${rows.length ? `<div class="leader-list">${rows.slice(0,8).map((r,i)=>`<div class="leader-row"><div class="rank">#${i+1}</div><div><strong>${escapeHtml(r.name)}</strong><small>${escapeHtml(r.title)}</small></div><div class="leader-score">${r.score}</div></div>`).join("")}</div>` : `<div class="empty-state">No legends listed yet.<br>Complete a prediction and save your profile to enter.</div>`}<div class="battle-actions" style="justify-content:center"><button class="cta" id="joinHall">ADD MY RESULT</button><button class="cta secondary" id="hallClose">CLOSE</button></div></section>`;
  document.getElementById("hallClose").onclick = () => state.result ? result() : goWelcome();
  document.getElementById("joinHall").onclick = () => {
    if (!state.result) { toastMessage("Complete a prediction first."); return; }
    const rows = JSON.parse(localStorage.getItem("auralithHall") || "[]");
    rows.push({ name: state.result.name, title: state.result.title, score: state.result.score });
    rows.sort((a,b) => b.score-a.score);
    localStorage.setItem("auralithHall", JSON.stringify(rows.slice(0,20)));
    hall();
    toastMessage("You joined the Hall of Fame!");
  };
}

function downloadCard(r) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200; canvas.height = 675;
  const c = canvas.getContext("2d");
  const grad = c.createLinearGradient(0,0,1200,675); grad.addColorStop(0,"#111936"); grad.addColorStop(1,"#24205a");
  c.fillStyle = grad; c.fillRect(0,0,1200,675);
  c.strokeStyle="rgba(120,210,255,.35)"; c.lineWidth=2; c.strokeRect(35,35,1130,605);
  c.fillStyle="#67dfff"; c.font="24px Arial"; c.fillText("AURALITH BIT  /  2027 FUTURE IDENTITY",80,95);
  c.fillStyle="#fff"; c.font="bold 58px Arial"; c.fillText(r.name.toUpper(),80,185);
  c.fillStyle="#9fcfff"; c.font="bold 42px Arial"; c.fillText(r.title,80,260);
  c.fillStyle="#fff"; c.font="25px Arial";
  c.fillText("Career  ·  "+r.career,80,335); c.fillText("Success Score  ·  "+r.score+"/100",80,380);
  c.fillText("Funny Weakness  ·  "+r.weakness,80,425); c.fillText("Lucky Tech  ·  "+r.luckyTech,80,470);
  c.fillStyle="#a8b1cf"; c.font="18px Arial"; c.fillText("DESIGN. DEVELOP. DELIVER.",80,585);
  c.fillText("Just-for-fun fortune",820,585);
  const finish = () => {
    const link = document.createElement("a");
    link.download = `${r.name.replace(/[^a-z0-9]/gi,"_")}-future-card.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    toastMessage("Future ID card downloaded!");
  };
  if (r.photo) {
    const image = new Image();
    image.onload = () => { c.drawImage(image,800,75,320,300); finish(); };
    image.src = r.photo;
  } else finish();
}

function playTone(frequency, duration) {
  if (!state.sound) return;
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    if (!playTone.ctx) playTone.ctx = new Context();
    const osc = playTone.ctx.createOscillator();
    const gain = playTone.ctx.createGain();
    osc.frequency.value = frequency;
    osc.type = "sine";
    gain.gain.setValueAtTime(.025, playTone.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, playTone.ctx.currentTime + duration);
    osc.connect(gain); gain.connect(playTone.ctx.destination);
    osc.start(); osc.stop(playTone.ctx.currentTime + duration);
  } catch (_) {}
}

document.getElementById("themeBtn").onclick = () => {
  state.theme = state.theme === "light" ? "dark" : "light";
  applyTheme(state.theme);
  toastMessage(state.theme === "light" ? "Light mode on" : "Dark mode on");
};
document.getElementById("brandBtn").onclick = goWelcome;
document.getElementById("hallBtn").onclick = hall;
document.getElementById("soundBtn").onclick = () => {
  state.sound = !state.sound;
  localStorage.setItem("auralithSound", state.sound ? "on" : "off");
  document.getElementById("soundBtn").classList.toggle("active", state.sound);
  document.getElementById("soundBtn").innerHTML = state.sound ? icon("target") : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Zm5 4 6 6m0-6-6 6"/></svg>';
  toastMessage(state.sound ? "Sound on" : "Sound muted");
};
document.getElementById("fullscreenBtn").onclick = () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
};

goWelcome();
