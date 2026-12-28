import { agendaVisible, preferencesOpened } from "../analytics/events.js";
import { useLocation } from "react-router-dom";
import React, { useState, useEffect, useRef } from "react";
import WhatsAppLink from "./WhatsAppLink.jsx";
import { whatsAppDraft } from "../utils/wa.js";
import { argentinaFee } from "../content/fees.js";

export default function AgendaForm({ onlineOnly = false, compact = false }) {
  const panel = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.intersectionRatio >= 0.5)) {
        agendaVisible();
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(panel.current);
    return () => observer.disconnect();
  }, [pathname]);

  const [mode, setMode] = useState("");
  const [period, setPeriod] = useState("");
  const [timing, setTiming] = useState("");
  const [expanded, setExpanded] = useState(false);
  const defaultMode = onlineOnly ? "online" : "unspecified";
  const modality = mode || defaultMode;
  const options = { modality, period, timing };

  return (
    <div ref={panel} className={compact ? "grid min-w-0 gap-2" : "grid min-w-0 gap-4"}>
      {!compact && (
        <p className="text-sm leading-relaxed text-sumi/80">
          <strong>40 minutos por sesión</strong> · {onlineOnly ? "Online" : "Olivos u online"}<br />
          {argentinaFee} ARS en Argentina · USD 35 desde el exterior
        </p>
      )}
      <WhatsAppLink placement="contact_direct" {...(expanded ? options : { modality: defaultMode })} />
      {!compact && (
        <p className="text-sm leading-relaxed text-sumi/75">
          Se abre un mensaje que podés editar. Tocá <strong>Enviar</strong> en WhatsApp para que me llegue.
          El turno se confirma cuando acordamos un horario.
        </p>
      )}
      <details className={compact ? "js-only min-w-0" : "js-only min-w-0 border-t border-black/15 pt-4"}
        onToggle={event => {
          setExpanded(event.currentTarget.open);
          if (event.currentTarget.open) preferencesOpened();
        }}>
        <summary className="cursor-pointer text-sm font-semibold">
          {compact ? "Agregar mis preferencias" : onlineOnly ? "Agregar horarios al mensaje (opcional)" : "Agregar modalidad u horarios al mensaje (opcional)"}
        </summary>
        <div className="mt-4 grid min-w-0 gap-4 text-sm">
          {!onlineOnly && (
            <label className="grid min-w-0 gap-1.5">
              Modalidad
              <select value={mode} onChange={event => setMode(event.target.value)}>
                <option value="">A definir</option>
                <option value="presencial">Presencial en Olivos</option>
                <option value="online">Online</option>
              </select>
            </label>
          )}
          <label className="grid min-w-0 gap-1.5">
            Franja preferida (hora de Argentina)
            <select value={period} onChange={event => setPeriod(event.target.value)}>
              <option value="">A convenir</option>
              <option>Mañana</option>
              <option>Tarde</option>
              <option>Noche</option>
            </select>
          </label>
          <label className="grid min-w-0 gap-1.5">
            ¿Cuándo te gustaría empezar?
            <select value={timing} onChange={event => setTiming(event.target.value)}>
              <option value="">A definir</option>
              <option value="Me gustaría empezar en los próximos días.">Próximos días</option>
              <option value="Me gustaría empezar la semana que viene.">La semana que viene</option>
              <option value="Por ahora solo quería consultar.">Quiero consultar primero</option>
            </select>
          </label>
          <div className="rounded-xl bg-washi/70 p-4 leading-relaxed">
            <p className="mb-1 font-semibold">Tu mensaje</p>
            <p className="whitespace-pre-line" aria-live="polite">{whatsAppDraft(options)}</p>
          </div>
          <WhatsAppLink placement="availability_form" {...options}>Abrir en WhatsApp</WhatsAppLink>
        </div>
      </details>
      {!compact && (
        <p className="text-xs leading-relaxed text-sumi/70">
          Este espacio no funciona como guardia. En caso de riesgo inmediato, acudí a una guardia o contactá emergencias.
        </p>
      )}
    </div>
  );
}
