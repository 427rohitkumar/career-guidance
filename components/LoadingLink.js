"use client";
import { useTransition } from "react";

export default function LoadingLink({ href, children, style }) {
  const [isPending, startTransition] = useTransition();

  const handleClick = (e) => {
    e.preventDefault();
    startTransition(() => {
      window.location.href = href;
    });
  };

  return (
    <button
      onClick={handleClick}
      style={{
        ...style,
        opacity: isPending ? 0.6 : 1,
        pointerEvents: isPending ? "none" : "auto",
        position: "relative",
      }}
    >
      {isPending ? "Loading..." : children}
    </button>
  );
}
