import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { sessionExamples } from "../content/sessionExamples.js";

const interval = 10000;
const count = sessionExamples.length;

export default function SessionExamples() {
  const root = useRef(null);
  const touchStart = useRef(null);
  const inView = useInView(root, { amount: 0.6 });
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const running = playing && inView && visible;
  const example = sessionExamples[index];

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => setPlaying(!motion.matches);
    const onVisibility = () => setVisible(!document.hidden);
    onMotionChange();
    onVisibility();
    motion.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      motion.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % count), interval);
    return () => window.clearTimeout(timer);
  }, [running, index]);

  function browse(step) {
    setPlaying(false);
    setIndex(i => (i + step + count) % count);
  }

  const toggle = playing ? "Pausar ejemplos" : "Reproducir ejemplos";
  return (
    <div ref={root} className="examples" role="group" aria-roledescription="carrusel"
      aria-label="Ejemplos hipotéticos de una sesión"
      onFocus={event => { if (event.target.matches(":focus-visible")) setPlaying(false); }}
      onKeyDown={event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        browse(event.key === "ArrowLeft" ? -1 : 1);
      }}>
      <div className="example-copy" aria-live={playing ? "off" : "polite"} aria-atomic="true"
        onTouchStart={event => { touchStart.current = event.touches.length === 1 ? event.touches[0] : null; }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={event => {
          if (!touchStart.current) return;
          const dx = event.changedTouches[0].clientX - touchStart.current.clientX;
          const dy = event.changedTouches[0].clientY - touchStart.current.clientY;
          touchStart.current = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) browse(dx < 0 ? 1 : -1);
        }}>
        <div key={index} className="example-exchange">
          <p className="example-label">Si me decís</p>
          <p className="example-thought">«{example.thought}»</p>
          <p className="example-label">Te preguntaría</p>
          <p className="example-question">{example.question}</p>
        </div>
      </div>
      <div className="example-controls js-only">
        {running && <span key={index} className="example-progress" aria-hidden="true" style={{ animationDuration: interval + "ms" }} />}
        <span>Ejemplo {index + 1} de {count}</span>
        <button type="button" aria-label={toggle} title={toggle} onClick={() => setPlaying(value => !value)}>
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
        <button type="button" aria-label="Ejemplo anterior" onClick={() => browse(-1)}>
          <ArrowLeft size={19} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Ejemplo siguiente" onClick={() => browse(1)}>
          <ArrowRight size={19} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
