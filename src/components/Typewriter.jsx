import { useEffect, useState } from 'react';
import './Typewriter.css';

// A line can be a plain string, or an array of { text, cls } tokens
// (used for syntax-colored code lines). These two helpers let the
// typing logic treat both shapes the same way.
function lineLength(line) {
  return typeof line === "string" ? line.length : line.reduce((sum, t) => sum + t.text.length, 0);
}

function sliceLine(line, n) {
  if (typeof line === "string") return line.slice(0, n);
  let remaining = n;
  const result = [];
  for (const token of line) {
    if (remaining <= 0) break;
    if (token.text.length <= remaining) {
      result.push(token);
      remaining -= token.text.length;
    } else {
      result.push({ ...token, text: token.text.slice(0, remaining) });
      remaining = 0;
    }
  }
  return result;
}

function renderLine(line) {
  if (typeof line === "string") return line;
  return line.map((token, i) => (
    <span className={token.cls} key={i}>{token.text}</span>
  ));
}

/**
 * Types out `lines` one character at a time, moving to the next line
 * once the current one is fully typed. Pass `restartKey` to reset and
 * replay the animation (e.g. when a new snippet is selected).
 *
 * `renderCompleted(index)`, if given, replaces a fully-typed line with
 * custom markup (e.g. turning "Email: jenna@..." into a real <a> tag
 * once it finishes typing) instead of the plain typed text.
 */
function Typewriter({ lines, speed = 22, lineDelay = 250, restartKey, className = "", renderCompleted }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [prevRestartKey, setPrevRestartKey] = useState(restartKey);

  // Reset the typing progress when restartKey changes (e.g. a new code
  // snippet is selected). Adjusting state during render — rather than in
  // an effect — is the recommended way to reset state on a prop change.
  if (restartKey !== prevRestartKey) {
    setPrevRestartKey(restartKey);
    setLineIndex(0);
    setCharIndex(0);
  }

  useEffect(() => {
    if (lineIndex >= lines.length) return;
    const currentLen = lineLength(lines[lineIndex]);

    if (charIndex < currentLen) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), speed);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, lineDelay);
    return () => clearTimeout(t);
  }, [lineIndex, charIndex, lines, speed, lineDelay]);

  const finished = lineIndex >= lines.length;

  return (
    <div className={`typewriter ${className}`}>
      {lines.slice(0, lineIndex).map((line, i) => (
        <div className="tw-line" key={i}>{renderCompleted ? renderCompleted(i) : renderLine(line)}</div>
      ))}
      {!finished && (
        <div className="tw-line">
          {renderLine(sliceLine(lines[lineIndex], charIndex))}
          <span className="tw-cursor">▍</span>
        </div>
      )}
      {finished && <span className="tw-cursor tw-cursor-blink">▍</span>}
    </div>
  );
}

export default Typewriter;
