import { Sparkle } from "@/components/ui/Icons";
import { Marquee } from "@/components/ui/Marquee";

const WORDS = ["Good wine", "Simple food", "Easy nights out", "Over-the-Rhine", "Natural & classic", "Snacks for sharing"];

export function Ribbon() {
  return (
    <div aria-hidden className="relative z-10 -my-px overflow-hidden bg-tangerine py-5 text-teal sm:py-7">
      <Marquee duration={38} repeat={2}>
        {WORDS.map((word, i) => (
          <span key={word} className="flex items-center">
            <span className={`display px-6 text-[clamp(2rem,4.4vw,4rem)] leading-none sm:px-10 ${i % 2 ? "italic" : ""}`}>{word}</span>
            <Sparkle size={22} className="text-white" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
