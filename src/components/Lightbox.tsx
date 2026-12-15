"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";

export default function Lightbox({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  /** The artwork — rendered inside the focusable trigger link. */
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = useCallback(() => dialogRef.current?.showModal(), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dialog.close();
    };
    const onClick = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("click", onClick);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      {/* The artwork is the trigger: whole frame clickable, the zoom cursor
          signals the affordance. A real <a href={src}> gives no-JS parity —
          without scripting the click opens the image natively, exactly what
          "View larger image" promises; with JS, preventDefault keeps the old
          dialog behavior (Enter activates; Space does not — link convention,
          accepted because Enter covers WCAG 2.1.1 and the fallback outweighs
          it). Focus restore is element-agnostic: the dialog refocuses this
          node on close. */}
      <a
        href={src}
        onClick={(e) => {
          // Modified clicks (Ctrl/Cmd/Shift) fall through to native link
          // behavior — the image opens in a new tab; a plain click opens
          // the dialog, exactly as the old <button> did.
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          open();
        }}
        aria-label="View larger image"
        className="block w-full cursor-zoom-in"
      >
        {children}
      </a>
      <dialog
        ref={dialogRef}
        aria-label={`Preview: ${alt}`}
        className="max-h-[90vh] max-w-[92vw] rounded border border-line bg-ink p-2 backdrop:bg-black/80"
      >
        <div className="relative h-[80vh] w-[86vw] max-w-[900px]">
          <Image
            src={src}
            alt={alt}
            fill
            /* Same reasoning as the binder prints (WorkBinder thumbOf): the
               source is already the size the box shows, and an optimizer
               request cancelled mid-encode wedges that URL for the process. */
            unoptimized
            className="object-contain"
          />
        </div>
        <form method="dialog" className="flex justify-end p-2">
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center rounded bg-surface px-6 font-medium text-ink hover:bg-base transition-colors"
          >
            Close
          </button>
        </form>
      </dialog>
    </>
  );
}