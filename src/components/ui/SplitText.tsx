import { Fragment, createElement, type CSSProperties, type ElementType } from "react";

type SplitTextProps = {
  /** Wrap words in *asterisks* to italicize them, use \n for a line break. */
  text: string;
  as?: ElementType;
  className?: string;
  emClassName?: string;
  delay?: number;
  style?: CSSProperties;
  id?: string;
};

type Run = { text: string; em: boolean };

/** Splits a line on whitespace only, so "*color*." stays one word with two styled runs. */
function toWords(line: string): Run[][] {
  const words: Run[][] = [];
  let current: Run[] = [];
  line.split("*").forEach((segment, segmentIndex) => {
    const em = segmentIndex % 2 === 1;
    for (const part of segment.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        if (current.length) words.push(current);
        current = [];
      } else {
        current.push({ text: part, em });
      }
    }
  });
  if (current.length) words.push(current);
  return words;
}

/** Word-by-word masked rise, triggered when the element scrolls into view. */
export function SplitText({
  text,
  as = "span",
  className,
  emClassName = "text-tangerine",
  delay = 0,
  style,
  id,
}: SplitTextProps) {
  const plain = text.replace(/\*/g, "").replace(/\n/g, " ");
  let index = 0;

  const lines = text.split("\n").map((line, lineIndex) => (
    <Fragment key={lineIndex}>
      {lineIndex > 0 && <br />}
      {toWords(line).map((runs, wordIndex, words) => (
        <Fragment key={wordIndex}>
          <span className="split-w">
            <span style={{ "--i": index++ } as CSSProperties}>
              {runs.map((run, runIndex) => (
                <Fragment key={runIndex}>
                  {run.em ? <span className={`italic ${emClassName}`}>{run.text}</span> : run.text}
                </Fragment>
              ))}
            </span>
          </span>
          {wordIndex < words.length - 1 && " "}
        </Fragment>
      ))}
    </Fragment>
  ));

  const isHeading = typeof as === "string" && /^h[1-6]$/.test(as);

  return createElement(
    as,
    {
      className,
      style: { "--delay": `${delay}ms`, ...style } as CSSProperties,
      "data-split": "",
      id,
      "aria-label": isHeading ? plain : undefined,
    },
    isHeading ? null : <span className="sr-only">{plain}</span>,
    <span aria-hidden>{lines}</span>,
  );
}
