import { useEffect, useState } from 'react';
import bowlEmpty from '../assets/matcha/bowl-empty.png';
import bowlFull from '../assets/matcha/bowl-full.png';
import miniMeIdle from '../assets/matcha/mini-me-idle.png';
import miniMeHappy from '../assets/matcha/mini-me-happy.png';
import './MatchaWidget.css';

// Whisk -> Pour -> Serve -> (reset). Each index is what the widget shows
// once you're AT that step, so STEPS[step] always matches the button/status
// on screen right now.
const STEPS = [
  { label: "Whisk", status: "" },
  { label: "Pour", status: "whisking..." },
  { label: "Serve", status: "pouring..." },
  { label: "Again?", status: "here you go!" },
];

function MatchaWidget() {
  const [step, setStep] = useState(0);
  const [showSpeech, setShowSpeech] = useState(false);

  // Hide the bubble as soon as we leave the "served" step (e.g. resetting
  // back to step 0). Adjusting state during render, rather than in an
  // effect, is the recommended way to react to this kind of state change.
  if (step !== 3 && showSpeech) {
    setShowSpeech(false);
  }

  // The speech bubble pops in a beat after the cup is served, not instantly.
  useEffect(() => {
    if (step !== 3) return;
    const t = setTimeout(() => setShowSpeech(true), 500);
    return () => clearTimeout(t);
  }, [step]);

  const handleStep = () => setStep((s) => (s === 3 ? 0 : s + 1));

  const whisking = step === 1;
  const bowlHasMatcha = step >= 1;
  const cupHasMatcha = step >= 2;
  const served = step === 3;

  return (
    <div className="matcha-widget">
      <p className="matcha-title">🍵 make me a matcha</p>

      <div className="matcha-scene">
        <div className="bowl-stack">
          <div className={`pixel-whisk ${whisking ? "whisking" : ""}`}></div>
          <img
            className="pixel-bowl"
            src={bowlHasMatcha ? bowlFull : bowlEmpty}
            alt={bowlHasMatcha ? "Bowl of freshly whisked matcha" : "Empty matcha bowl"}
          />
        </div>

        <div className={`pixel-cup ${served ? "served" : ""}`}>
          <div className={`pixel-cup-fill ${cupHasMatcha ? "filled" : ""}`}></div>
        </div>

        <div className="pixel-mini-me">
          <span className={`pixel-speech ${showSpeech ? "show" : ""}`}>thank you!</span>
          <img
            src={served ? miniMeHappy : miniMeIdle}
            alt={served ? "Pixel-art Jenna happily holding her matcha" : "Pixel-art Jenna waiting for matcha"}
          />
        </div>
      </div>

      <button className="matcha-btn" onClick={handleStep}>{STEPS[step].label}</button>
      <div className="matcha-status">{STEPS[step].status}</div>
    </div>
  );
}

export default MatchaWidget;
