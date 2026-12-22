import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/faq";
import { cn } from "@/lib/utils";

/** Expandable FAQ accordion. */
export function FAQSection() {
  const [open, setOpen] = useState<string | null>(FAQS[0]?.id ?? null);
  return (
    <div className="faq-list">
      {FAQS.map((f) => {
        const isOpen = open === f.id;
        return (
          <div key={f.id} className={cn("faq-item card", isOpen && "faq-item-open")}>
            <button
              className="faq-q"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : f.id)}
            >
              <span>{f.question}</span>
              <ChevronDown size={18} className={cn("faq-chevron", isOpen && "faq-chevron-open")} />
            </button>
            <div className={cn("faq-a", isOpen && "faq-a-open")} aria-hidden={!isOpen}>
              <p>{f.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
