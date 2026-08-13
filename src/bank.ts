export type Mood = "any" | "work" | "friendship" | "survival" | "wifi" | "groupchat";

const handwritten: { mood: Mood; text: string }[] = [
  { mood: "wifi", text: "You are the reason the Wi-Fi still works in this house today." },
  { mood: "survival", text: "The plot armor is holding. Barely. But it is holding." },
  { mood: "work", text: "Your calendar is afraid of you, and that is correct." },
  { mood: "friendship", text: "Someone in this city is glad you answered the text." },
  { mood: "groupchat", text: "The group chat is worse without you. Scientifically." },
  { mood: "survival", text: "You have survived every Tuesday so far. Keep the streak." },
  { mood: "work", text: "Inbox zero is a colonial myth. You are doing great in the ruins." },
  { mood: "wifi", text: "The router lights are green because you exist in this apartment." },
  { mood: "friendship", text: "Your weird little kindness is load-bearing architecture." },
  { mood: "survival", text: "The universe tried a side quest. You declined and ate soup." },
  { mood: "work", text: "You closed the laptop like a person with a spine. Incredible." },
  { mood: "groupchat", text: "Your reaction emoji did more emotional labor than HR this week." },
  { mood: "wifi", text: "You rebooted it. Civilization continued. Thank you, sysadmin of the living room." },
  { mood: "survival", text: "Sleep is coming. It is late, but it has read the invitation." },
  { mood: "friendship", text: "You are someone's favorite notification, even if they never say it." },
  { mood: "work", text: "The spreadsheet did not win. You merely allowed it to think that." },
  { mood: "survival", text: "You drank water. The organs have filed a formal thank-you." },
  { mood: "groupchat", text: "You left the chat on read with grace. A lost art." },
  { mood: "wifi", text: "Buffering ended because you believed in the packet." },
  { mood: "work", text: "That email could have been a haunting. You made it a paragraph." },
];

const you = [
  "You",
  "Your nervous system",
  "The version of you that answered anyway",
  "Today's protagonist",
  "The one holding the group chat together with tape",
  "Your future self",
  "The you that remembered the charger",
];

const gifts = [
  "are why the houseplants have not unionized",
  "are doing a secret excellent job",
  "are the reason the plot still has a second act",
  "kept the last brain cell employed",
  "are a limited edition and the factory is closed",
  "made the day slightly less cursed, which is a miracle",
  "are allowed to be a person and not a productivity app",
  "carried the vibe like a professional",
  "are still here, which is the whole questlog",
  "outperformed every expectation that was rude anyway",
];

const tails = [
  "Barely. But yes.",
  "The committee of raccoons in your mind agrees.",
  "Do not argue with the card.",
  "Screenshot this and send it to yourself.",
  "This is legally binding in three dream jurisdictions.",
  "The Wi-Fi nodded.",
  "Take a bow. Sit down. Both.",
  "The side quest can wait.",
  "Plot armor: applied.",
  "Wholesome. Unhinged. Accurate.",
];

const workBits = [
  "You replied to the thing. The thing did not deserve you, but still.",
  "A meeting ended and you were not trapped inside it forever.",
  "Your to-do list is a suggestion from a coward. You are not.",
  "You muted Slack like a wartime general.",
  "The deadline blinked first.",
  "You named the file correctly. Angels noted it.",
  "You asked a clarifying question and saved six people.",
  "Your camera-off expertise is elite-tier.",
];

const friendshipBits = [
  "You checked in. That is a spell.",
  "You remembered the thing they like. Legendary sidekick energy.",
  "You let someone be weird near you. Holy work.",
  "You are the friend who brings the charger and the gossip.",
  "You said 'same' at the exact right time.",
  "You showed up slightly late but with snacks. Perfect.",
];

const survivalBits = [
  "You put on real pants or you did not. Either way: survival.",
  "You left the house. The sky did not eat you.",
  "You ate a meal that was not a vibe. Respect.",
  "You went to bed before the sun negotiated.",
  "You did not start the new hobby at 2am. Growth.",
  "You survived the grocery lighting. A hero's trial.",
];

const wifiBits = [
  "You are the household IT department and you are unpaid and beloved.",
  "The password is still on the fridge because of you.",
  "You pointed the router toward hope and it worked.",
  "You said 'have you tried turning it off' with love.",
  "The little antenna icon is your familiar.",
];

const chatBits = [
  "You dropped a meme that reset the tone. Diplomat.",
  "You muted the chat and remained friends. Advanced magic.",
  "You typed, deleted, typed again, and sent the kind version.",
  "You are the reason this chat has a lore.",
  "Your nickname in there is correct and they should never change it.",
];

function pick<T>(arr: T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length];
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function generate(mood: Mood, salt = Date.now()): { text: string; mood: Mood } {
  const seed = hash(mood + ":" + salt);
  const roll = seed % 100;
  if (roll < 18) {
    const pool = handwritten.filter((h) => mood === "any" || h.mood === mood || h.mood === "any");
    return pick(pool.length ? pool : handwritten, seed);
  }
  if (mood === "work") return { mood, text: pick(workBits, seed) + " " + pick(tails, seed >> 3) };
  if (mood === "friendship") return { mood, text: pick(friendshipBits, seed) + " " + pick(tails, seed >> 3) };
  if (mood === "survival") return { mood, text: pick(survivalBits, seed) + " " + pick(tails, seed >> 3) };
  if (mood === "wifi") return { mood, text: pick(wifiBits, seed) + " " + pick(tails, seed >> 3) };
  if (mood === "groupchat") return { mood, text: pick(chatBits, seed) + " " + pick(tails, seed >> 3) };
  const text = `${pick(you, seed)} ${pick(gifts, seed >> 2)}. ${pick(tails, seed >> 4)}`;
  return { mood: "any", text };
}

export const moods: Mood[] = ["any", "work", "friendship", "survival", "wifi", "groupchat"];
