import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  texts: string[];
}

export const Typewriter: React.FC<TypewriterProps> = ({ texts }) => {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentText = texts[index];
    
    if (displayText.length < currentText.length) {
      // Typing phase: duration is 2.5s total for the word
      const speed = (2500 / currentText.length);
      timer = setTimeout(() => {
        setDisplayText(currentText.slice(0, displayText.length + 1));
      }, speed);
    } else {
      // Fast pause: 300ms before next word
      timer = setTimeout(() => {
        setDisplayText('');
        setIndex((prev) => (prev + 1) % texts.length);
      }, 300);
    }

    return () => clearTimeout(timer);
  }, [displayText, index, texts]);

  return (
    <span className="relative inline-flex items-center">
      <span className="font-sans font-black gradient-text-vibrant min-w-[20px]">
        {displayText}
      </span>
      <span className="inline-block w-1 md:w-2 h-[0.9em] bg-brand-emerald ml-1 animate-blink self-center" />
    </span>
  );
};
