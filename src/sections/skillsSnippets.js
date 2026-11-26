// Turns a plain code line into an array of { text, cls } tokens for
// syntax-colored, typewriter-friendly rendering. Handles string
// literals and a per-language keyword list; a line-comment prefix
// colors the whole line as a comment.
function highlightLine(line, { keywords = [], commentPrefix } = {}) {
  if (commentPrefix && line.trimStart().startsWith(commentPrefix)) {
    return [{ text: line, cls: "tok-com" }];
  }

  if (!keywords.length) {
    const strPattern = /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g;
    return splitByPattern(line, strPattern, () => "tok-str");
  }

  const strSource = `"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'`;
  const kwSource = `\\b(?:${keywords.join("|")})\\b`;
  const pattern = new RegExp(`(${strSource})|(${kwSource})`, "g");

  const tokens = [];
  let lastIndex = 0;
  let match;
  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index), cls: "tok-plain" });
    }
    tokens.push({ text: match[0], cls: match[1] ? "tok-str" : "tok-kw" });
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), cls: "tok-plain" });
  }
  return tokens.length ? tokens : [{ text: line, cls: "tok-plain" }];
}

function splitByPattern(line, pattern, clsFor) {
  const tokens = [];
  let lastIndex = 0;
  let match;
  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index), cls: "tok-plain" });
    }
    tokens.push({ text: match[0], cls: clsFor(match) });
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), cls: "tok-plain" });
  }
  return tokens.length ? tokens : [{ text: line, cls: "tok-plain" }];
}

const GREETING = "Hi, I'm Jenna! Welcome to my portfolio.";

// Each entry: filename shown in the fake editor tab, the plain source
// lines, and the options passed to highlightLine for that language.
const snippetSource = {
  Java: {
    filename: "Greet.java",
    opts: { commentPrefix: "//", keywords: ["public", "class", "static", "void", "main", "String"] },
    lines: [
      "// Greet.java",
      "public class Greet {",
      `    public static void main(String[] args) {`,
      `        System.out.println("${GREETING}");`,
      "    }",
      "}",
    ],
  },
  Python: {
    filename: "greet.py",
    opts: { commentPrefix: "#", keywords: ["print", "def"] },
    lines: [
      "# greet.py",
      `print("${GREETING}")`,
    ],
  },
  C: {
    filename: "greet.c",
    opts: { commentPrefix: "//", keywords: ["include", "int", "return", "printf"] },
    lines: [
      "// greet.c",
      "#include <stdio.h>",
      "",
      "int main() {",
      `    printf("${GREETING}\\n");`,
      "    return 0;",
      "}",
    ],
  },
  "C++": {
    filename: "greet.cpp",
    opts: { commentPrefix: "//", keywords: ["include", "int", "return", "std", "cout", "endl"] },
    lines: [
      "// greet.cpp",
      "#include <iostream>",
      "",
      "int main() {",
      `    std::cout << "${GREETING}" << std::endl;`,
      "    return 0;",
      "}",
    ],
  },
  HTML: {
    filename: "greet.html",
    opts: { keywords: ["p"] },
    lines: [
      "<!-- greet.html -->",
      `<p>${GREETING}</p>`,
    ],
  },
  CSS: {
    filename: "greet.css",
    opts: { commentPrefix: "/*", keywords: ["content", "body"] },
    lines: [
      "/* greet.css */",
      "body::before {",
      `  content: "${GREETING}";`,
      "}",
    ],
  },
  SQLite: {
    filename: "greet.sql",
    opts: { commentPrefix: "--", keywords: ["SELECT", "AS"] },
    lines: [
      "-- greet.sql",
      `SELECT '${GREETING.replace("'", "''")}' AS greeting;`,
    ],
  },
  React: {
    filename: "Greet.jsx",
    opts: { commentPrefix: "//", keywords: ["function", "return", "p"] },
    lines: [
      "// Greet.jsx",
      "function Greet() {",
      `  return <p>${GREETING}</p>;`,
      "}",
    ],
  },
  R: {
    filename: "greet.R",
    opts: { commentPrefix: "#", keywords: ["cat"] },
    lines: [
      "# greet.R",
      `cat("${GREETING}\\n")`,
    ],
  },
  JavaScript: {
    filename: "greet.js",
    opts: { commentPrefix: "//", keywords: ["console", "log"] },
    lines: [
      "// greet.js",
      `console.log("${GREETING}");`,
    ],
  },
  "Node.js": {
    filename: "server.js",
    opts: { commentPrefix: "//", keywords: ["const", "require", "console", "log"] },
    lines: [
      "// server.js",
      "const http = require('http');",
      `console.log("${GREETING}");`,
    ],
  },
  FastAPI: {
    filename: "app.py",
    opts: { commentPrefix: "#", keywords: ["from", "import", "def", "return"] },
    lines: [
      "# app.py",
      "from fastapi import FastAPI",
      "",
      "app = FastAPI()",
      "",
      '@app.get("/")',
      "def greet():",
      `    return {"message": "${GREETING}"}`,
    ],
  },
  Scala: {
    filename: "greet.scala",
    opts: { commentPrefix: "//", keywords: ["object", "extends", "App", "println"] },
    lines: [
      "// greet.scala",
      "object Greet extends App {",
      `  println("${GREETING}")`,
      "}",
    ],
  },
  "Tailwind CSS": {
    filename: "index.html",
    opts: { keywords: ["p", "class"] },
    lines: [
      "<!-- index.html -->",
      `<p class="text-center text-xl font-bold">${GREETING}</p>`,
    ],
  },
  Git: {
    filename: "terminal",
    opts: { commentPrefix: "$", keywords: ["git"] },
    lines: [
      '$ git commit -m "greet"',
      `>> ${GREETING}`,
    ],
  },
};

// Public snippet lookup: { filename, lines: token[][] } keyed by skill name.
export const skillSnippets = Object.fromEntries(
  Object.entries(snippetSource).map(([name, { filename, lines, opts }]) => [
    name,
    { filename, lines: lines.map((line) => highlightLine(line, opts)) },
  ])
);
