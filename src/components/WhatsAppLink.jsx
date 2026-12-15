import React from "react";
import { useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { modalityForPath, whatsAppURL } from "../utils/wa.js";

export default function WhatsAppLink({
  placement, modality, period, timing, children, className = "home-contact", ...props
}) {
  const { pathname } = useLocation();
  const mode = modality || modalityForPath(pathname);
  return (
    <a
      href={whatsAppURL({ modality: mode, period, timing })}
      target="_blank"
      rel="noopener noreferrer"
      data-wa-location={placement}
      data-wa-modality={mode}
      className={className}
      {...props}
    >
      <MessageCircle aria-hidden="true" className="shrink-0" size={19} />
      {children || "Consultar por WhatsApp"}
    </a>
  );
}
