import React from 'react';

interface TextRevealProps {
  text: string;
  accentWord?: string;
  className?: string;
  baseDelayMs?: number;
}

/**
 * Aceternity Text-Generate / AnimMasterLib masked word reveal.
 * Places spaces outside inline-block word masks so word spacing, copy-paste,
 * and screen-reader pronunciation remain exact with zero CLS.
 */
export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  accentWord,
  className = '',
  baseDelayMs = 40,
}) => {
  const words = text.split(' ');

  return (
    <span className={`ncg-text-reveal ${className}`.trim()}>
      {words.map((word, idx) => {
        const isAccent =
          accentWord && word.replace(/[.,!?]/g, '').toLowerCase() === accentWord.toLowerCase();
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="ncg-word-mask">
              <span
                className={`ncg-word-inner ${isAccent ? 'ncg-accent-word' : ''}`}
                style={{ animationDelay: `${baseDelayMs + idx * 55}ms` }}
              >
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? ' ' : null}
          </React.Fragment>
        );
      })}
    </span>
  );
};
