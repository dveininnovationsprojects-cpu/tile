
document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initNav();
  initChatbot();
  initContactForm();
});

function initYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

function initChatbot() {
  const root = document.getElementById("chatbot-root");
  if (!root) return;

  const toggle = document.createElement("button");
  toggle.className = "chatbot-toggle";
  toggle.textContent = "💬";
  root.appendChild(toggle);

  const win = document.createElement("div");
  win.className = "chatbot-window";
  win.style.display = "none";
  win.innerHTML = `
    <div class="chatbot-header">
      <span>TileLux Assistant</span>
      <small style="font-size:0.7rem;">Room · Finish · Page</small>
    </div>
    <div class="chatbot-body" id="chatBody"></div>
    <div class="chatbot-input">
      <input type="text" id="chatInput" placeholder="Type: living room, kitchen, bathroom, showroom..." />
      <button id="chatSend">Send</button>
    </div>
  `;
  root.appendChild(win);

  const body = win.querySelector("#chatBody");
  const input = win.querySelector("#chatInput");
  const send = win.querySelector("#chatSend");

  function addMessage(text, type) {
    const msg = document.createElement("div");
    msg.className = "chat-msg " + type;
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  }

  addMessage(
    "Hi! I’m the TileLux Assistant. Tell me your room or project type (living room, bedroom, kitchen, bathroom, showroom, lobby) and I’ll suggest which pages to check.",
    "bot"
  );

  toggle.addEventListener("click", () => {
    win.style.display = win.style.display === "none" ? "flex" : "none";
  });

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, "user");
    input.value = "";
    respondToUser(text, addMessage);
  }

  send.addEventListener("click", handleSend);
  input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") handleSend();
  });
}

function respondToUser(text, addMessage) {
  const t = text.toLowerCase();

  if (t.includes("living")) {
    addMessage(
      "For living rooms, start with glossy or matt floor tiles on the ‘Tiles’ page and then explore white & stone looks in ‘Collections’ and ‘Gallery’.",
      "bot"
    );
  } else if (t.includes("bedroom")) {
    addMessage(
      "For bedrooms, look at soft stone and matt options in the ‘Tiles’ page and see calmer looks in the Gallery.",
      "bot"
    );
  } else if (t.includes("kitchen")) {
    addMessage(
      "For kitchens, combine easy-clean floor tiles with coordinated wall sets from the ‘Tiles’ page. You can also add a subtle feature wall.",
      "bot"
    );
  } else if (t.includes("bath") || t.includes("toilet") || t.includes("washroom")) {
    addMessage(
      "For bathrooms, use the ‘Bathroom sets’ ideas under Tiles and pick marble only for dry counters or niches if needed.",
      "bot"
    );
  } else if (t.includes("showroom") || t.includes("shop") || t.includes("store")) {
    addMessage(
      "For showrooms, see ‘Gallery Showroom Pack’ under Collections and check the ‘Showroom’ page for how to plan floors + walls.",
      "bot"
    );
  } else if (t.includes("lobby") || t.includes("office") || t.includes("reception")) {
    addMessage(
      "For offices and lobbies, use the ‘Lobby & Reception Line’ in Collections and marble highlights from the ‘Marble’ page.",
      "bot"
    );
  } else if (t.includes("project") || t.includes("quote") || t.includes("contact")) {
    addMessage(
      "For real projects, you would fill the Contact form with city + flat/space size + timelines. This demo only shows a confirmation message.",
      "bot"
    );
  } else {
    addMessage(
      "Browse Tiles for main surfaces, Marble for highlights, Collections for ready combos and Gallery for visual ideas. Then use Contact to send a project brief in a real site.",
      "bot"
    );
  }
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your project brief has been recorded for this demo site. In production, this would be sent to the TileLux team.");
    form.reset();
  });
}
