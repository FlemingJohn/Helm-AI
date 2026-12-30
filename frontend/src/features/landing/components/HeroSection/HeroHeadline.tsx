import { heroHeadlineLines } from "../../content/heroContent";

export const HeroHeadline = () => {
  const wordStepStarts = heroHeadlineLines.map((_line, lineIndex) =>
    heroHeadlineLines.slice(0, lineIndex).reduce((wordTotal, previousLine) => wordTotal + previousLine.words.length, 0),
  );

  return (
    <h1 className="hero-section-headline">
      {heroHeadlineLines.map((line, lineIndex) => (
        <span key={line.words.join(" ")} className="hero-section-line">
          {line.words.map((word, wordIndex) => {
            const wordStep = (wordStepStarts[lineIndex] ?? 0) + wordIndex;
            const isLastWord = wordIndex === line.words.length - 1;
            return (
              <span key={word} className={`hero-section-word hero-word-step-${wordStep}`}>
                {word}
                {isLastWord && line.endsWithSignalStop ? <span className="text-signal-stop">.</span> : null}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
};
