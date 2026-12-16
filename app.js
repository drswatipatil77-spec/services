// Edit the text here. Add real photos as images/<id>.jpg and they replace the illustrations automatically.
const IG = "https://instagram.com/identity.studio.in";

const SERVICES = [
  {
    id: "professional-media",
    name: "Build Professional Media",
    intro: "Your work, shown properly. We plan and create the posts, reels and pages that make your business look credible and consistent online.",
    points: ["Content plan and posting style", "Posts, reels and carousels", "A feed that matches your brand"],
    alt: "Phone showing a professional social media feed",
    g: ["#5B3FE0", "#F23B7F"]
  },
  {
    id: "personal-media",
    name: "Build Personal Media",
    intro: "Your own story in your own voice. We help you build a personal page that sounds like you and attracts the right people.",
    points: ["Finding your voice and topics", "Captions and bio that feel like you", "Simple routine you can keep up"],
    alt: "Person sharing their story on a phone",
    g: ["#FA7C7C", "#C2185B"]
  },
  {
    id: "profiles",
    name: "Build Professional Profiles",
    intro: "LinkedIn, portfolio and bio pages that say clearly who you are and what you do, so people understand you in seconds.",
    points: ["LinkedIn and portfolio setup", "Headline, bio and about text", "Clean, consistent look across pages"],
    alt: "Professional profile page with photo and details",
    g: ["#1E1446", "#5B3FE0"]
  },
  {
    id: "shoot",
    name: "Build Professional Shoot",
    intro: "A guided photo session with lighting and direction, so you look natural and relaxed. You get images ready for profiles and media.",
    points: ["Posing and direction on the day", "Portraits for profiles and media", "Edited, ready-to-use photos"],
    alt: "Photographer shooting a portrait with ring light",
    g: ["#F23B7F", "#5B3FE0"]
  },
  {
    id: "looks",
    name: "Consult for Looks",
    intro: "One-to-one advice on clothes, grooming and presence, so you feel at ease in front of people and in front of the camera.",
    points: ["Style that suits you and your work", "Grooming and colour guidance", "Confidence tips for talking and presenting"],
    alt: "Person checking their look in a mirror",
    g: ["#FA7C7C", "#5B3FE0"]
  }
];

const P = (x, y, c, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle r="38"/><path d="M-65 150V115a65 65 0 0 1 130 0v35z"/></g>`;

const PH = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect width="150" height="290" rx="26" fill="#fff"/><rect x="12" y="24" width="126" height="242" rx="14" fill="#EDE8FF"/>`;

const ART = {
  "professional-media":
    PH(245, 80) +
    `<rect x="24" y="40" width="46" height="46" rx="8" fill="#F23B7F"/><rect x="76" y="40" width="46" height="46" rx="8" fill="#5B3FE0"/><rect x="24" y="92" width="46" height="46" rx="8" fill="#FA7C7C"/><rect x="76" y="92" width="46" height="46" rx="8" fill="#1E1446"/><rect x="24" y="144" width="98" height="50" rx="8" fill="#C2185B"/><path d="M62 160l26 9-26 9z" fill="#fff"/></g><circle cx="470" cy="130" r="42" fill="#fff"/><path d="M470 152l-22-22a12 12 0 0 1 22-9 12 12 0 0 1 22 9z" fill="#F23B7F"/>`,
  "personal-media":
    P(200, 230, "#1E1446", 1.5) +
    PH(340, 110) +
    `<rect x="24" y="44" width="100" height="40" rx="18" fill="#FA7C7C"/><rect x="40" y="100" width="94" height="40" rx="18" fill="#5B3FE0"/><rect x="24" y="156" width="80" height="40" rx="18" fill="#FA7C7C"/></g><circle cx="540" cy="110" r="36" fill="#fff"/><path d="M540 130l-18-18a10 10 0 0 1 18-8 10 10 0 0 1 18 8z" fill="#C2185B"/>`,
  profiles:
    `<rect x="130" y="80" width="380" height="300" rx="22" fill="#fff"/><rect x="130" y="80" width="380" height="70" rx="22" fill="#F23B7F"/>` +
    P(210, 185, "#1E1446", 0.7) +
    `<circle cx="210" cy="185" r="50" fill="none" stroke="#fff" stroke-width="8"/><rect x="280" y="170" width="190" height="20" rx="10" fill="#1E1446"/><rect x="280" y="204" width="130" height="14" rx="7" fill="#B7ABE8"/><rect x="160" y="262" width="320" height="14" rx="7" fill="#EDE8FF"/><rect x="160" y="292" width="280" height="14" rx="7" fill="#EDE8FF"/><rect x="160" y="326" width="110" height="32" rx="16" fill="#5B3FE0"/><circle cx="520" cy="90" r="34" fill="#FFC61A"/><path d="M505 90l11 11 20-22" stroke="#1E1446" stroke-width="8" fill="none"/>`,
  shoot:
    `<circle cx="190" cy="190" r="100" fill="none" stroke="#fff" stroke-width="22"/><circle cx="190" cy="190" r="62" fill="#FFC61A" opacity=".9"/><rect x="176" y="290" width="28" height="130" fill="#fff"/>` +
    P(420, 250, "#1E1446", 1.5) +
    `<rect x="300" y="100" width="120" height="80" rx="14" fill="#fff"/><circle cx="360" cy="140" r="26" fill="#5B3FE0"/><circle cx="360" cy="140" r="12" fill="#FA7C7C"/><rect x="330" y="86" width="40" height="14" rx="5" fill="#fff"/>`,
  looks:
    `<ellipse cx="380" cy="230" rx="140" ry="190" fill="#fff" opacity=".9"/><ellipse cx="380" cy="230" rx="116" ry="166" fill="#EDE8FF"/>` +
    P(380, 210, "#5B3FE0", 1.1) +
    P(150, 260, "#1E1446", 1.3) +
    `<path d="M520 90l60 40v10H460v-10l60-40m0 0v-18a14 14 0 1 1 14-14" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`
};

function initServices() {
  const tabs = document.getElementById("tabs");
  const panel = document.getElementById("panel");
  if (!tabs || !panel) return;

  function show(id, push) {
    const s = SERVICES.find((x) => x.id === id) || SERVICES[0];
    const gradId = `g-${s.id}`;

    [...tabs.children].forEach((b) => {
      const on = b.dataset.id === s.id;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });

    panel.innerHTML = `
      <div class="pic">
        <svg viewBox="0 0 640 480" role="img" aria-label="${s.alt}" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="${s.g[0]}"/>
              <stop offset="1" stop-color="${s.g[1]}"/>
            </linearGradient>
          </defs>
          <rect width="640" height="480" fill="url(#${gradId})"/>
          ${ART[s.id]}
        </svg>
        <img src="images/${s.id}.jpg" alt="${s.alt}" onerror="this.remove()">
      </div>
      <div class="body">
        <h2>${s.name}</h2>
        <p>${s.intro}</p>
        <ul>${s.points.map((p) => `<li>${p}</li>`).join("")}</ul>
        <a class="btn" href="${IG}">Talk to us about this</a>
      </div>`;

    if (push) history.replaceState(null, "", "#" + s.id);
  }

  tabs.innerHTML = "";
  SERVICES.forEach((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.textContent = s.name;
    b.dataset.id = s.id;
    b.onclick = () => show(s.id, true);
    b.onkeydown = (e) => {
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (k) {
        e.preventDefault();
        const n = tabs.children[(i + k + SERVICES.length) % SERVICES.length];
        n.focus();
        n.click();
      }
    };
    tabs.appendChild(b);
  });

  window.addEventListener("hashchange", () => show(location.hash.slice(1), false));
  show(location.hash.slice(1), false);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initServices);
} else {
  initServices();
}
