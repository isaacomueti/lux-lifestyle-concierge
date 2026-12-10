import { useState, useEffect } from "react";

const phrases = [
  "to perfection.",
  "beyond measure.",
  "without limits.",
];

const TypewriterText = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = phrases[phraseIndex];

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex < currentPhrase.length) {
      // Typing
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 60);
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      // Hold before deleting
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      // Deleting
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 35);
    } else if (isDeleting && charIndex === 0) {
      // Move to next phrase
      setIsDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, currentPhrase]);

  return (
    <span className="inline">
      {currentPhrase.slice(0, charIndex)}
      <span className="inline-block w-[2px] h-[0.85em] bg-gold ml-0.5 align-baseline animate-[blink_1s_step-end_infinite]" />
    </span>
  );
};

export default TypewriterText;
