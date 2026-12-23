/* Mobile navigation */
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

if (menu && nav) {
  menu.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

/* Automatic copyright year */
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

/* Rotating hero text */
const rotating = document.getElementById("rotating");
if (rotating) {
  const labels = ["AWS CLOUD", "LINUX", "DEVOPS"];
  let i = 0;
  setInterval(() => {
    rotating.style.opacity = "0";
    setTimeout(() => {
      i = (i + 1) % labels.length;
      rotating.textContent = labels[i];
      rotating.style.opacity = "1";
    }, 220);
  }, 2600);
}

/* AWS visitor counter */
const API_URL = "https://19sd6n27i9.execute-api.ap-south-1.amazonaws.com/visitors";

async function updateVisitorCount() {
  const countElement = document.getElementById("visitor-count");
  const statusElement = document.getElementById("visitor-status");
  if (!countElement || !statusElement) return;

  try {
    const response = await fetch(API_URL, { method: "GET" });
    if (!response.ok) throw new Error(`API returned HTTP ${response.status}`);

    let data = await response.json();

    // Support both direct JSON and Lambda proxy response formats.
    if (typeof data.body === "string") {
      data = JSON.parse(data.body);
    } else if (data.body && typeof data.body === "object") {
      data = data.body;
    }

    const count = data.visitors ?? data.count;
    if (count === undefined || count === null || Number.isNaN(Number(count))) {
      throw new Error("The API response did not contain visitors or count.");
    }

    countElement.textContent = Number(count).toLocaleString();
    statusElement.textContent = "Live count · Powered by AWS";
  } catch (error) {
    console.error("Visitor counter error:", error);
    countElement.textContent = "—";
    statusElement.textContent = "Counter unavailable · Check API/CORS";
  }
}

updateVisitorCount();
