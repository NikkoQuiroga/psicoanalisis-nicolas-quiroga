import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import WhatsAppLink from "./WhatsAppLink.jsx";

export default function WhatsAppFab() {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const header = document.getElementById("site-header");
    let frame;
    const update = () => {
      if (!mobile.matches) {
        setHidden(true);
        return;
      }
      const top = Math.max(0, header?.getBoundingClientRect().bottom || 0);
      const links = document.querySelectorAll('main a[data-wa-location], main a[href^="https://wa.me/"]');
      const visible = Array.from(links).some(link => {
        if (link.closest("details:not([open])")) return false;
        const box = link.getBoundingClientRect();
        return box.width > 0 && box.height > 0 && box.top >= top && box.bottom <= window.innerHeight &&
          box.left >= 0 && box.right <= window.innerWidth;
      });
      const options = document.querySelector("#agenda-form details[open]")?.getBoundingClientRect();
      const choosing = options && options.bottom > top && options.top < window.innerHeight;
      setHidden(visible || !!choosing || !!document.getElementById("mobile-nav"));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const resize = window.ResizeObserver && new ResizeObserver(schedule);
    resize?.observe(document.querySelector("main"));
    resize?.observe(header);
    const changes = new MutationObserver(schedule);
    changes.observe(document.getElementById("root"), { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      changes.disconnect();
      resize?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  if (hidden) return null;
  return (
    <div className="wa-dock md:hidden">
      <WhatsAppLink placement="floating" className="wa-floating">Consultar por WhatsApp</WhatsAppLink>
    </div>
  );
}
