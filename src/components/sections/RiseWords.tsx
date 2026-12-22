import { Fragment } from "react";

import { RiseLetters } from "./RiseLetters";

// RiseLetters for a heading that may wrap. Every word is one inline box, so a line breaks between
// words; only a word wider than the whole line breaks inside, instead of being cut off. The box of a
// word clips its rising letters (clip-rise, it moves neither the layout nor the baseline). The
// letters count through all words: offset is the number of letters before this text. The words are
// aria-hidden, so the h1 carries aria-label.
export function RiseWords({
  text,
  step = 0,
  offset = 0,
  delay = 0,
  scroll,
}: {
  text: string;
  step?: number;
  offset?: number;
  delay?: number;
  scroll?: boolean;
}) {
  const words = text.split(" ");

  return words.map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span aria-hidden="true" className="clip-rise inline-block max-w-full">
        <RiseLetters
          text={word}
          step={step}
          delay={delay}
          scroll={scroll}
          offset={offset + Array.from(words.slice(0, index).join("")).length}
        />
      </span>
    </Fragment>
  ));
}
