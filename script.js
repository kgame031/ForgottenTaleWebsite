const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

console.log("Welcome to ForgottenTale.");


// Character profile dialog
const profileOverlay = document.querySelector("#character-profile");
const profileDialog = profileOverlay?.querySelector(".profile-dialog");
const profileClose = profileOverlay?.querySelector(".profile-close");
const profileImage = document.querySelector("#profile-image");
const profileName = document.querySelector("#profile-name");
const profileRole = document.querySelector("#profile-role");
const profileSummary = document.querySelector("#profile-summary");
const profileDetail = document.querySelector("#profile-detail");
let lastFocusedCharacter = null;

function openCharacterProfile(card) {
  if (!profileOverlay || !profileDialog) return;
  lastFocusedCharacter = card;
  const name = card.dataset.character;
  const image = card.querySelector(".portrait-frame img");
  profileName.textContent = name || "";
  profileRole.textContent = card.dataset.role || "";
  profileSummary.textContent = card.dataset.summary || "";
  profileDetail.textContent = card.dataset.detail || "";
  profileImage.src = image?.getAttribute("src") || "";
  profileImage.alt = image?.alt || `${name} character portrait`;
  profileOverlay.classList.add("is-open");
  profileOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("profile-open");
  profileClose?.focus();
}

function closeCharacterProfile() {
  if (!profileOverlay?.classList.contains("is-open")) return;
  profileOverlay.classList.remove("is-open");
  profileOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("profile-open");
  lastFocusedCharacter?.focus();
}

document.querySelectorAll(".character-card").forEach((card) => {
  card.addEventListener("click", () => openCharacterProfile(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCharacterProfile(card);
    }
  });
});

profileClose?.addEventListener("click", closeCharacterProfile);
profileOverlay?.addEventListener("click", (event) => {
  if (event.target === profileOverlay) closeCharacterProfile();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCharacterProfile();
});

// ForgottenTale – Google Analytics consent
const cookieBanner = document.getElementById("cookie-banner");
const acceptAnalytics = document.getElementById("accept-analytics");
const rejectAnalytics = document.getElementById("reject-analytics");

const GA_MEASUREMENT_ID = "G-P5PF556W3K";
const CONSENT_KEY = "forgottentale-analytics-consent";

function loadGoogleAnalytics() {
    if (window.forgottenTaleAnalyticsLoaded) return;

    window.forgottenTaleAnalyticsLoaded = true;

    window.dataLayer = window.dataLayer || [];

    function gtag() {
        window.dataLayer.push(arguments);
    }

    window.gtag = gtag;

    gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
    });

    gtag("consent", "update", {
        analytics_storage: "granted"
    });

    gtag("js", new Date());
    gtag("config", GA_MEASUREMENT_ID);

    const googleScript = document.createElement("script");
    googleScript.async = true;
    googleScript.src =
        "https://www.googletagmanager.com/gtag/js?id=" +
        GA_MEASUREMENT_ID;

    document.head.appendChild(googleScript);
}

function saveAnalyticsConsent(choice) {
    try {
        localStorage.setItem(CONSENT_KEY, choice);
    } catch (error) {
        console.warn("Could not save analytics consent.", error);
    }

    if (cookieBanner) {
        cookieBanner.hidden = true;
    }

    if (choice === "accepted") {
        loadGoogleAnalytics();
    }
}

if (cookieBanner && acceptAnalytics && rejectAnalytics) {
    let savedConsent = null;

    try {
        savedConsent = localStorage.getItem(CONSENT_KEY);
    } catch (error) {
        console.warn("Could not read analytics consent.", error);
    }

    if (savedConsent === "accepted") {
        loadGoogleAnalytics();
    } else if (savedConsent === "rejected") {
        cookieBanner.hidden = true;
    } else {
        cookieBanner.hidden = false;
    }

    acceptAnalytics.addEventListener("click", () => {
        saveAnalyticsConsent("accepted");
    });

    rejectAnalytics.addEventListener("click", () => {
        saveAnalyticsConsent("rejected");
    });
}

