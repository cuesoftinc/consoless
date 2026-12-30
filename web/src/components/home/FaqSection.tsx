"use client";

import { useState } from "react";
import FAQItem from "@/components/ui/FAQItem";
import { ANCHORS } from "./links";
import Section from "./Section";

export const FAQS = [
  {
    question: "Do I need to know how to code?",
    answer:
      "No. You will describe the game in plain language and change it by chatting. If you do code, you will be able to read and edit the generated code and download the game as a project.",
  },
  {
    question: "Is it free?",
    answer:
      "Yes. The demo is free, and the hosted service will be free with 20 generations a day. Self-hosting is free forever.",
  },
  {
    question: "Who owns the games I make?",
    answer:
      "You will. The engine and the runtime will be MIT-licensed, so you can keep building on your game anywhere.",
  },
  {
    question: "Can I make a copy of an existing game?",
    answer:
      "No. Consoless will not copy named games, characters or console designs. Ask for one and you will get an original game of the same kind instead.",
  },
  {
    question: "What kinds of games will I be able to make?",
    answer:
      "None yet: this is a demo. Stage one will cover retro and 2D games: puzzles, platformers, shooters and top-down adventures. 3D games come in stage two, and installable desktop games in stage three.",
  },
  {
    question: "Who can use it?",
    answer:
      "Anyone can look around the Arcade without an account. You need to be 16 or older to use the Studio.",
  },
  {
    question: "Will it be safe to play games other people made?",
    answer:
      "That is the plan. Every game will be checked before it is published, and will run in a sandbox on a separate address where it cannot read your session, your cookies or your account.",
  },
] as const;

export interface FaqSectionProps {
  onOpen?: (index: number) => void;
}

/** Single-open accordion; the first question starts open. */
export default function FaqSection({ onOpen }: FaqSectionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id={ANCHORS.faq} title="Questions and answers">
      <div className="max-w-200">
        {FAQS.map((faq, index) => (
          <FAQItem
            key={faq.question}
            question={faq.question}
            answer={faq.answer}
            expanded={open === index}
            onToggle={() => {
              const next = open === index ? null : index;
              setOpen(next);
              if (next !== null) onOpen?.(next);
            }}
          />
        ))}
      </div>
    </Section>
  );
}
