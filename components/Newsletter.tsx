"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Check } from "@/components/ui/Icons";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "subscribed">("idle");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("subscribed");
  }

  if (status === "subscribed") {
    return (
      <p
        role="status"
        className="flex items-center justify-center gap-2 rounded-full border border-line-dark bg-paper/5 px-6 py-4 text-sm font-medium text-paper"
      >
        <Check className="h-4 w-4 text-accent" />
        You&apos;re on the list. First access to Drop 07 lands in your inbox.
      </p>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto mt-10 flex w-full max-w-md flex-col gap-3 sm:flex-row"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@yours.com"
        className="h-14 flex-1 rounded-full border border-line-dark bg-paper/5 px-6 text-base text-paper placeholder:text-paper/45 focus:border-paper/60 focus:outline-none"
      />
      <Button type="submit" variant="dark" size="lg">
        Get first access
        <ArrowRight className="h-5 w-5" />
      </Button>
    </form>
  );
}