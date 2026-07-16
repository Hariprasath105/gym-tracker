/* ============================================================
   GYM TRACKER – AI Fitness Chat Widget
   Kommunicate-powered with local fallback
   ============================================================ */

(function () {
  /* ── Inject Styles ────────────────────────────────────────── */
  const style = document.createElement('style');
  style.textContent = `
    #gym-chat-bubble {
      position: fixed;
      bottom: 28px;
      right: 28px;
      width: 58px;
      height: 58px;
      border-radius: 50%;
      background: linear-gradient(135deg, #10b981, #059669);
      color: #fff;
      font-size: 26px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 99999;
      box-shadow: 0 6px 28px rgba(16,185,129,.45);
      transition: transform .2s, box-shadow .2s;
      border: none;
      outline: none;
      animation: chatPulse 2.5s infinite;
    }
    @keyframes chatPulse {
      0%,100% { box-shadow: 0 6px 28px rgba(16,185,129,.45); }
      50%      { box-shadow: 0 6px 40px rgba(16,185,129,.75); }
    }
    #gym-chat-bubble:hover { transform: scale(1.1); }

    #gym-chat-unread {
      position: absolute;
      top: -4px; right: -4px;
      background: #ef4444;
      color: #fff;
      border-radius: 50%;
      width: 20px; height: 20px;
      font-size: 11px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Inter', sans-serif;
    }

    #gym-chat-window {
      position: fixed;
      bottom: 100px;
      right: 28px;
      width: 380px;
      height: 540px;
      border-radius: 20px;
      background: var(--bg-card, #1c2230);
      border: 1px solid var(--border, #21262d);
      box-shadow: 0 24px 80px rgba(0,0,0,.5);
      display: flex;
      flex-direction: column;
      z-index: 99998;
      overflow: hidden;
      transform: scale(0.85) translateY(30px);
      opacity: 0;
      pointer-events: none;
      transition: all .3s cubic-bezier(.34,1.56,.64,1);
      font-family: 'Inter', sans-serif;
    }
    #gym-chat-window.open {
      transform: scale(1) translateY(0);
      opacity: 1;
      pointer-events: all;
    }

    body.light-mode #gym-chat-window {
      background: #fff;
      border-color: #e2e8f0;
      box-shadow: 0 24px 80px rgba(0,0,0,.15);
      color: #0f172a;
    }

    #gym-chat-header {
      padding: 16px 20px;
      background: linear-gradient(135deg, #064e3b, #10b981);
      display: flex;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;
    }
    #gym-chat-header .chat-avatar {
      width: 40px; height: 40px;
      border-radius: 50%;
      background: rgba(255,255,255,.2);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      flex-shrink: 0;
    }
    #gym-chat-header .chat-info { flex: 1; }
    #gym-chat-header .chat-name { font-size: 15px; font-weight: 700; color: #fff; }
    #gym-chat-header .chat-status {
      font-size: 11px;
      color: rgba(255,255,255,.75);
      display: flex;
      align-items: center;
      gap: 5px;
    }
    #gym-chat-header .chat-status::before {
      content: '';
      width: 7px; height: 7px;
      background: #86efac;
      border-radius: 50%;
      display: inline-block;
    }
    #gym-chat-close {
      background: rgba(255,255,255,.15);
      border: none;
      color: #fff;
      width: 32px; height: 32px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background .2s;
    }
    #gym-chat-close:hover { background: rgba(255,255,255,.3); }

    #gym-chat-msgs {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      scroll-behavior: smooth;
    }
    #gym-chat-msgs::-webkit-scrollbar { width: 4px; }
    #gym-chat-msgs::-webkit-scrollbar-track { background: transparent; }
    #gym-chat-msgs::-webkit-scrollbar-thumb { background: rgba(255,255,255,.1); border-radius: 4px; }

    .gym-msg {
      max-width: 85%;
      animation: msgIn .25s ease;
    }
    @keyframes msgIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

    .gym-msg.bot { align-self: flex-start; }
    .gym-msg.user { align-self: flex-end; }

    .gym-msg-bubble {
      padding: 10px 14px;
      border-radius: 16px;
      font-size: 13.5px;
      line-height: 1.5;
    }
    .gym-msg.bot .gym-msg-bubble {
      background: rgba(16,185,129,.12);
      color: var(--text-primary, #e6edf3);
      border-bottom-left-radius: 4px;
      border: 1px solid rgba(16,185,129,.2);
    }
    body.light-mode .gym-msg.bot .gym-msg-bubble {
      background: #f0fdf4;
      color: #0f172a;
      border-color: #bbf7d0;
    }
    .gym-msg.user .gym-msg-bubble {
      background: linear-gradient(135deg, #10b981, #059669);
      color: #fff;
      border-bottom-right-radius: 4px;
    }
    .gym-msg-time {
      font-size: 10px;
      color: var(--text-secondary, #8b949e);
      margin-top: 4px;
      padding: 0 4px;
    }
    .gym-msg.user .gym-msg-time { text-align: right; }

    .gym-chat-typing {
      align-self: flex-start;
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 10px 16px;
      background: rgba(16,185,129,.1);
      border: 1px solid rgba(16,185,129,.2);
      border-radius: 16px;
      border-bottom-left-radius: 4px;
      animation: msgIn .25s ease;
    }
    .gym-chat-typing span {
      width: 7px; height: 7px;
      background: #10b981;
      border-radius: 50%;
      animation: typingDot 1.2s infinite;
    }
    .gym-chat-typing span:nth-child(2) { animation-delay: .2s; }
    .gym-chat-typing span:nth-child(3) { animation-delay: .4s; }
    @keyframes typingDot { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-5px)} }

    #gym-chat-quick {
      padding: 0 16px 10px;
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .gym-quick-btn {
      background: rgba(16,185,129,.08);
      border: 1px solid rgba(16,185,129,.25);
      color: #10b981;
      border-radius: 20px;
      padding: 5px 12px;
      font-size: 11.5px;
      cursor: pointer;
      transition: all .2s;
      font-family: 'Inter', sans-serif;
    }
    .gym-quick-btn:hover { background: rgba(16,185,129,.2); }
    body.light-mode .gym-quick-btn { background: #f0fdf4; border-color: #86efac; color: #059669; }

    #gym-chat-input-row {
      padding: 12px 16px;
      border-top: 1px solid var(--border, #21262d);
      display: flex;
      gap: 8px;
      align-items: center;
      background: var(--bg-secondary, #161b22);
      flex-shrink: 0;
    }
    body.light-mode #gym-chat-input-row { background: #f8fafc; border-color: #e2e8f0; }

    #gym-chat-input {
      flex: 1;
      background: var(--bg-primary, #0d1117);
      border: 1px solid var(--border, #21262d);
      border-radius: 10px;
      padding: 9px 14px;
      color: var(--text-primary, #e6edf3);
      font-size: 13.5px;
      font-family: 'Inter', sans-serif;
      outline: none;
      transition: border-color .2s;
    }
    body.light-mode #gym-chat-input { background: #fff; border-color: #e2e8f0; color: #0f172a; }
    #gym-chat-input:focus { border-color: #10b981; }
    #gym-chat-input::placeholder { color: var(--text-secondary, #8b949e); }

    #gym-chat-send {
      width: 38px; height: 38px;
      border-radius: 10px;
      background: linear-gradient(135deg, #10b981, #059669);
      border: none;
      color: #fff;
      font-size: 16px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform .15s;
      flex-shrink: 0;
    }
    #gym-chat-send:hover { transform: scale(1.08); }
  `;
  document.head.appendChild(style);

  /* ── Bot Responses ────────────────────────────────────────── */
  const BOT_RESPONSES = {
    greeting: [
      "Hi there! 💪 I'm your AI fitness assistant. Ask me anything about workouts, nutrition, or your progress!",
    ],
    workout: [
      "Great question! Based on your profile, I recommend starting with compound movements like squats and deadlifts. These engage multiple muscle groups and maximize calorie burn. 🏋️",
      "For muscle gain, focus on progressive overload — increase weight or reps each week. Aim for 3–5 sets of 6–12 reps per exercise. 💪",
      "Rest days are just as important as workout days! Your muscles grow during recovery. I recommend at least 1–2 rest days per week. 😴"
    ],
    nutrition: [
      "For optimal performance, aim for 1.6–2.2g of protein per kg of body weight daily. Chicken, eggs, Greek yogurt, and legumes are excellent sources! 🥗",
      "Staying hydrated is key! Drink at least 2–3 litres of water per day, and more on workout days. Dehydration can reduce performance by up to 20%. 💧",
      "Pre-workout: eat carbs + protein 1–2 hours before. Post-workout: protein within 30 minutes helps muscle recovery. 🍳"
    ],
    bmi: [
      "BMI (Body Mass Index) = weight (kg) ÷ height (m)². The healthy range is 18.5–24.9. Your AI Dashboard shows your live BMI tracked by our ML model! 📊",
      "BMI is a useful starting point, but it doesn't account for muscle mass. Use it alongside body fat % and measurements for the full picture. 🔬"
    ],
    motivation: [
      "You've got this! 🔥 Remember: every champion was once a beginner. Consistency beats perfection every single time.",
      "Small daily improvements lead to massive results. Show up today, even if it's just for 20 minutes! 💯",
      "Your only competition is who you were yesterday. Keep pushing! 🚀"
    ],
    default: [
      "I'm here to help with your fitness journey! You can ask me about workouts, nutrition, BMI, or motivation. 💪",
      "Great question! For personalized recommendations, our AI Dashboard analyzes your profile data in real time. Check the 'My Progress' tab! 📈",
      "I'm constantly learning! Try asking about specific workouts, calorie goals, or how to improve your attendance streak. 🎯"
    ]
  };

  function getBotReply(msg) {
    const m = msg.toLowerCase();
    if (m.match(/hi|hello|hey|namaste/)) return pick(BOT_RESPONSES.greeting);
    if (m.match(/workout|exercise|training|lift|gym|chest|back|leg|shoulder/)) return pick(BOT_RESPONSES.workout);
    if (m.match(/food|eat|diet|protein|calorie|nutrition|meal|water|hydrat/)) return pick(BOT_RESPONSES.nutrition);
    if (m.match(/bmi|weight|fat|body|mass|height/)) return pick(BOT_RESPONSES.bmi);
    if (m.match(/motivat|inspire|tired|give up|hard|struggle|help/)) return pick(BOT_RESPONSES.motivation);
    return pick(BOT_RESPONSES.default);
  }

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function now() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  /* ── Build DOM ────────────────────────────────────────────── */
  // Bubble
  const bubble = document.createElement('button');
  bubble.id = 'gym-chat-bubble';
  bubble.innerHTML = '💬';
  bubble.title = 'AI Fitness Chat';

  const unread = document.createElement('span');
  unread.id = 'gym-chat-unread';
  unread.textContent = '1';
  bubble.appendChild(unread);
  document.body.appendChild(bubble);

  // Window
  const win = document.createElement('div');
  win.id = 'gym-chat-window';
  win.setAttribute('role', 'dialog');
  win.setAttribute('aria-label', 'AI Fitness Chat');
  win.innerHTML = `
    <div id="gym-chat-header">
      <div class="chat-avatar">🤖</div>
      <div class="chat-info">
        <div class="chat-name">FitAI Assistant</div>
        <div class="chat-status">Online • Powered by AI</div>
      </div>
      <button id="gym-chat-close" title="Close chat">✕</button>
    </div>
    <div id="gym-chat-msgs"></div>
    <div id="gym-chat-quick">
      <button class="gym-quick-btn" data-msg="What workout should I do today?">💪 Today's Workout</button>
      <button class="gym-quick-btn" data-msg="Give me nutrition tips">🥗 Nutrition Tips</button>
      <button class="gym-quick-btn" data-msg="Motivate me!">🔥 Motivate Me</button>
      <button class="gym-quick-btn" data-msg="What is BMI?">📊 BMI Info</button>
    </div>
    <div id="gym-chat-input-row">
      <input id="gym-chat-input" placeholder="Ask your AI fitness coach…" autocomplete="off" maxlength="300" />
      <button id="gym-chat-send" title="Send">➤</button>
    </div>
  `;
  document.body.appendChild(win);

  /* ── Logic ────────────────────────────────────────────────── */
  const msgs = win.querySelector('#gym-chat-msgs');
  const input = win.querySelector('#gym-chat-input');
  let isOpen = false;

  function addMsg(text, who) {
    const div = document.createElement('div');
    div.className = `gym-msg ${who}`;
    div.innerHTML = `
      <div class="gym-msg-bubble">${text}</div>
      <div class="gym-msg-time">${now()}</div>
    `;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function showTyping() {
    const t = document.createElement('div');
    t.className = 'gym-chat-typing';
    t.id = 'gym-typing';
    t.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(t);
    msgs.scrollTop = msgs.scrollHeight;
    return t;
  }

  function removeTyping() {
    const t = document.getElementById('gym-typing');
    if (t) t.remove();
  }

  async function sendMessage(text) {
    if (!text.trim()) return;
    addMsg(text, 'user');
    input.value = '';

    const typing = showTyping();

    const apiKey = "YOUR_GEMINI_API_KEY";
    let reply = null;

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "You are a highly motivating, knowledgeable AI fitness coach for GYM TRACKER. Keep your responses concise, friendly, and formatted nicely. Answer this: " + text }] }]
        })
      });

      if (response.ok) {
        const data = await response.json();
        reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) {
          reply = reply.replace(/\\*\\*(.*?)\\*\\*/g, '<strong>$1</strong>').replace(/\\n/g, '<br>');
        }
      } else {
        console.warn("Gemini API failed, falling back to local ML models.");
      }
    } catch (err) {
      console.warn("Network error with Gemini API, falling back to local ML models.", err);
    }

    // Fallback: Local ML API
    if (!reply) {
      try {
        const res = await fetch(`http://localhost:8080/api/ml/trainer-recommendation?goal=${encodeURIComponent(text)}&experience=Intermediate`, {
          signal: AbortSignal.timeout(3000)
        });
        if (res.ok) {
          const data = await res.json();
          if (data.trainer_name) {
            reply = `Based on your query, I'd recommend connecting with <strong>${data.trainer_name}</strong>! ${getBotReply(text)}`;
          }
        }
      } catch (_) { /* Ignore local ML failure */ }
    }

    // Ultimate Fallback: Static Responses
    if (!reply) {
      reply = getBotReply(text);
    }

    typing.remove();
    addMsg(reply, 'bot');
  }

  function toggleChat() {
    isOpen = !isOpen;
    win.classList.toggle('open', isOpen);
    bubble.innerHTML = isOpen ? '✕' : '💬';
    if (isOpen) {
      unread.style.display = 'none';
      if (msgs.children.length === 0) {
        setTimeout(() => addMsg("👋 Hi! I'm your AI fitness coach. How can I help you today?", 'bot'), 400);
      }
      setTimeout(() => input.focus(), 350);
    } else {
      bubble.innerHTML = '💬';
    }
  }

  bubble.addEventListener('click', toggleChat);
  win.querySelector('#gym-chat-close').addEventListener('click', toggleChat);

  win.querySelector('#gym-chat-send').addEventListener('click', () => sendMessage(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(input.value); });

  win.querySelectorAll('.gym-quick-btn').forEach(btn => {
    btn.addEventListener('click', () => sendMessage(btn.dataset.msg));
  });

  // Show greeting notification badge after 3s
  setTimeout(() => {
    unread.style.display = 'flex';
    bubble.style.animation = 'none';
    void bubble.offsetWidth;
    bubble.style.animation = '';
  }, 3000);

})();
