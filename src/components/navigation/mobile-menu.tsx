"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";

export function MobileMenu({ items }: { items: readonly { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const path=usePathname();const trigger=useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onEscape = (event: KeyboardEvent) => { if (event.key === "Escape") {setOpen(false);trigger.current?.focus();} };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [open]);

  return (
    <div className="triad-mobile-nav">
      <button
        ref={trigger}
        className={`menu-button ${open ? "is-open" : ""}`}
        type="button"
        aria-expanded={open}
        aria-controls="triad-mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
        <span className="menu-lines" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      {open ? (
        <nav id="triad-mobile-menu" className="mobile-panel" aria-label="Navegación móvil">
          {items.map((item) => (
            <Link key={item.href} href={item.href} aria-current={path===item.href?"page":path.startsWith(item.href+"/")?"location":undefined} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/portafolio" aria-current={path==="/portafolio"?"page":path.startsWith("/portafolio/")?"location":undefined} onClick={() => setOpen(false)}>
            Portafolio
          </Link>
          <Link href="/contacto" aria-current={path==="/contacto"?"page":undefined} onClick={() => setOpen(false)}>
            Hablemos
          </Link>
        </nav>
      ) : null}
    </div>
  );
}
