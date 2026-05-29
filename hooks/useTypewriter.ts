'use client';

import { useState, useEffect } from 'react';

interface UseTypewriterProps {
  texts: string[];
  speed?: number;
  deleteSpeed?: number;
  delayBetweenTexts?: number;
  startDelay?: number;
}

export function useTypewriter({
  texts,
  speed = 80,
  deleteSpeed = 40,
  delayBetweenTexts = 2000,
  startDelay = 0,
}: UseTypewriterProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    // Cursor blink effect
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    const currentText = texts[currentTextIndex];
    let timeout: NodeJS.Timeout;

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        if (displayedText.length < currentText.length) {
          timeout = setTimeout(() => {
            setDisplayedText((prev) => prev + currentText[prev.length]);
          }, speed);
        } else {
          // Text complete, wait before deleting
          timeout = setTimeout(() => {
            setIsDeleting(true);
          }, delayBetweenTexts);
        }
      } else {
        // Deleting
        if (displayedText.length > 0) {
          timeout = setTimeout(() => {
            setDisplayedText((prev) => prev.slice(0, -1));
          }, deleteSpeed);
        } else {
          // Text deleted, move to next text
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    };

    if (startDelay && currentTextIndex === 0 && displayedText === '') {
      timeout = setTimeout(handleTyping, startDelay);
    } else {
      handleTyping();
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentTextIndex, texts, speed, deleteSpeed, delayBetweenTexts, startDelay]);

  return {
    displayedText,
    cursor: showCursor ? '|' : ' ',
    isTyping: !isDeleting || displayedText.length > 0,
  };
}
