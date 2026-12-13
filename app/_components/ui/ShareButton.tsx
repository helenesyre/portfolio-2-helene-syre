"use client";
import { Share2 } from "lucide-react";
import Button from "./Button";

export default function ShareButton({ title }: { title: string }) {
  function handleShare() {
    navigator.share({
      title: title,
      url: window.location.href,
    });
  }

  return (
    <Button variant="medium" color="tertiary" onClick={handleShare}>
      <Share2 size={18} strokeWidth={1.5} />
      Share
    </Button>
  );
}
