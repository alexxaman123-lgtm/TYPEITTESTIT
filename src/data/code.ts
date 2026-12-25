/** Short, working pieces of code to type, written for this site. */
export type CodeLanguage = "JavaScript" | "Python" | "HTML" | "CSS" | "SQL" | "C";

export const CODE: Record<CodeLanguage, string[]> = {
  JavaScript: [
    "function countWords(text) {\n  const words = text.trim().split(/\\s+/);\n  return words.filter((w) => w.length > 0).length;\n}\n\nconst note = \"The goat eats the red roses\";\nconsole.log(`${countWords(note)} words`);",
    "const scores = [64, 71, 58, 90, 83];\nconst best = Math.max(...scores);\nconst mean = scores.reduce((a, b) => a + b, 0) / scores.length;\n\nif (best > mean * 1.2) {\n  console.log(\"New record:\", best);\n} else {\n  console.log(\"Average run:\", mean.toFixed(1));\n}",
    "async function loadUser(id) {\n  const res = await fetch(`/api/users/${id}`);\n  if (!res.ok) {\n    throw new Error(\"User \" + id + \" not found\");\n  }\n  const { name, email = null } = await res.json();\n  return { id, name, email };\n}",
    "export class Timer {\n  #start = 0;\n\n  begin() {\n    this.#start = Date.now();\n  }\n\n  get seconds() {\n    return Math.round((Date.now() - this.#start) / 1000);\n  }\n}",
  ],
  Python: [
    "def average(values):\n    \"\"\"Return the mean of a list of numbers.\"\"\"\n    if not values:\n        return 0.0\n    return sum(values) / len(values)\n\nspeeds = [52, 61, 58, 70]\nprint(f\"Average: {average(speeds):.1f} WPM\")",
    "from collections import Counter\n\nwith open(\"notes.txt\", encoding=\"utf-8\") as file:\n    words = file.read().lower().split()\n\nfor word, count in Counter(words).most_common(5):\n    print(f\"{word:<12} {count}\")",
    "class Goat:\n    def __init__(self, name, height=0):\n        self.name = name\n        self.height = height\n\n    def climb(self, metres):\n        self.height += metres\n        return self.height >= 3000",
    "squares = {n: n ** 2 for n in range(1, 11) if n % 2 == 0}\n\nfor key, value in squares.items():\n    if value > 50:\n        break\n    print(key, \"->\", value)",
  ],
  HTML: [
    "<form action=\"/search\" method=\"get\">\n  <label for=\"q\">Search</label>\n  <input id=\"q\" name=\"q\" type=\"search\" required>\n  <button type=\"submit\">Go</button>\n</form>",
    "<article class=\"card\">\n  <img src=\"/goat.webp\" alt=\"A goat on a ridge\">\n  <h2>Above the clouds</h2>\n  <p>He climbs at <strong>60 words</strong> a minute.</p>\n  <a href=\"/story\">Read more</a>\n</article>",
    "<table>\n  <thead>\n    <tr><th>Name</th><th>WPM</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Ada</td><td>84</td></tr>\n    <tr><td>Linus</td><td>77</td></tr>\n  </tbody>\n</table>",
  ],
  CSS: [
    ".card {\n  display: grid;\n  gap: 1rem;\n  padding: 1.5rem 2rem;\n  border-radius: 12px;\n  background: #190b0f;\n}\n\n.card:hover {\n  transform: translateY(-4px);\n}",
    "@media (max-width: 760px) {\n  .menu {\n    flex-direction: column;\n    gap: 0.5rem;\n  }\n\n  .menu > a[aria-current=\"page\"] {\n    color: #ff2548;\n  }\n}",
    ":root {\n  --accent: hsl(348 100% 57%);\n  --space: clamp(16px, 4vw, 48px);\n}\n\nmain {\n  margin: 0 auto;\n  padding: var(--space);\n  max-width: calc(72rem + 2 * var(--space));\n}",
  ],
  SQL: [
    "SELECT name, MAX(wpm) AS best\nFROM runs\nWHERE accuracy >= 95 AND seconds = 60\nGROUP BY name\nORDER BY best DESC\nLIMIT 10;",
    "CREATE TABLE runs (\n  id INTEGER PRIMARY KEY,\n  user_id INTEGER NOT NULL,\n  wpm NUMERIC(5, 1) CHECK (wpm > 0),\n  typed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);",
    "SELECT u.name, COUNT(r.id) AS tests\nFROM users AS u\nLEFT JOIN runs AS r ON r.user_id = u.id\nWHERE u.created_at >= '2026-01-01'\nGROUP BY u.name\nHAVING COUNT(r.id) > 3;",
  ],
  C: [
    "#include <stdio.h>\n\nint main(void) {\n  int sum = 0;\n  for (int i = 1; i <= 100; i++) {\n    if (i % 3 == 0) sum += i;\n  }\n  printf(\"%d\\n\", sum);\n  return 0;\n}",
    "char *find(char *text, char wanted) {\n  while (*text != '\\0') {\n    if (*text == wanted) return text;\n    text++;\n  }\n  return NULL;\n}",
    "typedef struct {\n  char name[32];\n  float wpm;\n} Run;\n\nint faster(const Run *a, const Run *b) {\n  return a->wpm > b->wpm ? 1 : 0;\n}",
  ],
};

const WORDS: Record<CodeLanguage, string> = {
  JavaScript: "async await break class const else export for function get if let new return this throw typeof while null true false", Python: "and as break class def else for from if import in not or return self while with None True False",
  HTML: "", CSS: "", SQL: "SELECT FROM WHERE GROUP BY ORDER DESC LIMIT CREATE TABLE PRIMARY KEY NOT NULL CHECK DEFAULT AS LEFT JOIN ON HAVING AND INTEGER NUMERIC TIMESTAMP", C: "char const else float for if int return struct typedef void while NULL",
};
/** Which kind of token every character belongs to: k keyword, s string, c comment, n number, t tag. */
export function paint(code: string, language: CodeLanguage): string[] {
  const kinds: string[] = new Array(code.length).fill(""), mark = (re: RegExp, kind: string) => { for (const m of code.matchAll(re)) for (let i = m.index; i < m.index + m[0].length; i++) if (!kinds[i]) kinds[i] = kind; };
  mark(/"""[\s\S]*?"""|"[^"\n]*"|'[^'\n]*'|`[^`]*`/g, "s"); if (language === "HTML") mark(/<\/?[a-z0-9]+|>/g, "t"); if (language === "CSS") mark(/[a-z-]+(?=:)|@[a-z]+/g, "k");
  if (language === "C") mark(/#include <[^>]+>/g, "c"); if (WORDS[language]) mark(new RegExp(`\\b(${WORDS[language].split(" ").join("|")})\\b`, "g"), "k"); mark(/#[0-9a-f]{3,6}\b|\b\d[\d.]*(px|rem|vw)?/g, "n"); return kinds;
}
