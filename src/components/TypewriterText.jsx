import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/languageStore';

export default function TypewriterText() {
  const { t, lang } = useLanguage();
  const words = t.hero.typewriterWords;
  const [state, setState] = useState({ lang, index: 0, subIndex: 0, isDeleting: false });

  const activeIndex = state.lang === lang ? state.index % words.length : 0;
  const activeSub = state.lang === lang ? state.subIndex : 0;
  const activeDeleting = state.lang === lang ? state.isDeleting : false;

  useEffect(() => {
    const currentWord = words[activeIndex] || '';

    if (activeSub === currentWord.length + 1 && !activeDeleting) {
      const timeout = setTimeout(() => {
        setState({ lang, index: activeIndex, subIndex: activeSub, isDeleting: true });
      }, 1800);
      return () => clearTimeout(timeout);
    }

    if (activeSub === 0 && activeDeleting) {
      const timeout = setTimeout(() => {
        setState({ lang, index: (activeIndex + 1) % words.length, subIndex: 0, isDeleting: false });
      }, 40);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setState({
        lang,
        index: activeIndex,
        subIndex: activeSub + (activeDeleting ? -1 : 1),
        isDeleting: activeDeleting
      });
    }, activeDeleting ? 36 : 72);

    return () => clearTimeout(timeout);
  }, [lang, words, activeIndex, activeSub, activeDeleting]);

  const currentText = words[activeIndex] || '';

  return (
    <span className="typewriter-dynamic-text">
      {currentText.substring(0, activeSub)}
      <span className="typewriter-cursor">|</span>
    </span>
  );
}
