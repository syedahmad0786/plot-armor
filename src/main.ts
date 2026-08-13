import "./style.css";
import { animate } from "motion";
import { generate, moods, type Mood } from "./bank";
import { bindTilt, reducedMotion } from "./studio";

const textEl = document.querySelector("#card-text")!;
const moodEl = document.querySelector("#card-mood")!;
const moodsEl = document.querySelector("#moods")!;
const card = document.querySelector<HTMLElement>("#card")!;
const cardFace = document.querySelector<HTMLElement>("#card-face")!;
let mood: Mood = "any";
let current = generate(mood);

function render() {
  textEl.textContent = current.text;
  moodEl.textContent = current.mood === "any" ? "general omen" : current.mood;
}

async function flipDraw(nextMood: Mood): Promise<void> {
  if (!reducedMotion()) {
    await animate(cardFace, { rotateY: [0, 90] }, { duration: 0.16 });
    mood = nextMood;
    current = generate(mood);
    render();
    await animate(cardFace, { rotateY: [-90, 0] }, { duration: 0.22 });
    return;
  }
  mood = nextMood;
  current = generate(mood);
  render();
}

for (const m of moods) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = m === "any" ? "any omen" : m;
  b.className = m === mood ? "on" : "";
  b.onclick = () => {
    moodsEl.querySelectorAll("button").forEach((x) => x.classList.remove("on"));
    b.classList.add("on");
    void flipDraw(m);
  };
  moodsEl.append(b);
}

document.querySelector("#draw")!.addEventListener("click", () => {
  void flipDraw(mood);
});

function paintCard(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1350;
  const g = c.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, 0, 1350);
  grd.addColorStop(0, "#3a1e27");
  grd.addColorStop(1, "#2a161d");
  g.fillStyle = grd;
  g.fillRect(0, 0, 1080, 1350);
  g.strokeStyle = "#e4c07a";
  g.lineWidth = 4;
  g.strokeRect(48, 48, 984, 1254);
  g.fillStyle = "#e4c07a";
  g.font = "700 28px sans-serif";
  g.fillText((current.mood === "any" ? "GENERAL OMEN" : current.mood).toUpperCase(), 90, 160);
  g.fillStyle = "#f6ead2";
  g.font = "italic 64px Georgia";
  wrap(g, current.text, 90, 420, 900, 78);
  g.font = "22px sans-serif";
  g.fillStyle = "#b79a8a";
  g.fillText("PLOT ARMOR  ·  a Fun Toy", 90, 1240);
  return c;
}

function wrap(g: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  const words = text.split(" ");
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (g.measureText(test).width > max) {
      g.fillText(line, x, y);
      line = w;
      y += lh;
    } else line = test;
  }
  g.fillText(line, x, y);
}

document.querySelector("#save")!.addEventListener("click", () => {
  const c = paintCard();
  c.toBlob(async (blob) => {
    if (!blob) return;
    const file = new File([blob], "plot-armor.png", { type: "image/png" });
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: "Plot Armor" });
    } else {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "plot-armor.png";
      a.click();
    }
  });
});

function enterCard(): void {
  if (reducedMotion()) return;
  const deck = document.querySelector<HTMLElement>("#deck");
  if (deck) {
    void animate(deck, { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] }, { duration: 0.8 });
  }
}

bindTilt(card, 12, 22);
enterCard();
render();
