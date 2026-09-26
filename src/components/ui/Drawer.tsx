"use client";

import { useLenis } from "lenis/react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { CloseIcon } from "./Icons";

type DrawerProps = {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: ReactNode;
  children: ReactNode;
};

/** Right-hand panel built on the native <dialog> (focus trap, Esc, and inert background for free). */
export function Drawer({ open, onClose, eyebrow, title, children }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const lenis = useLenis();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      lenis?.stop();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, lenis]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => {
      lenis?.start();
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [lenis, onClose]);

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}
    >
      <div className="flex h-full flex-col">
        <header className="flex items-start justify-between gap-6 border-b border-teal/12 px-6 py-6 sm:px-10 sm:py-8">
          <div>
            {eyebrow && <p className="eyebrow text-burnt">{eyebrow}</p>}
            <h2 id={titleId} className="display mt-3 text-[clamp(2.2rem,5vw,3.2rem)]">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="flex size-12 shrink-0 items-center justify-center rounded-full border border-teal/20 transition-colors hover:border-tangerine hover:bg-tangerine hover:text-white"
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-8 sm:px-10 sm:py-10" data-lenis-prevent>
          {children}
        </div>
      </div>
    </dialog>
  );
}
