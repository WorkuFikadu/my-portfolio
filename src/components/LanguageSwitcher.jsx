import React, { useState, useEffect, useRef } from 'react';
import { Languages, ChevronDown, Check } from 'lucide-react';
import { LANGUAGES } from '../utils/translations';
import { useLanguage } from '../context/languageStore';

export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang, langMeta } = useLanguage();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (compact) {
    return (
      <div className="nav-lang-dropdown-wrap" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="nav-lang-cycle-btn"
          title={`Language: ${langMeta.label}`}
          aria-label={`Select language (current: ${langMeta.label})`}
          aria-expanded={open}
          aria-haspopup="menu"
        >
          <Languages size={14} />
          <span>{langMeta.short}</span>
          <ChevronDown size={13} className={`nav-more-chevron ${open ? 'rotated' : ''}`} />
        </button>

        {open && (
          <div className="nav-more-dropdown nav-lang-menu" role="menu">
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                role="menuitemradio"
                aria-checked={lang === item.code}
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
                className={`nav-dropdown-item nav-lang-option ${lang === item.code ? 'active' : ''}`}
              >
                <span className="lang-option-code">{item.short}</span>
                <span className="lang-option-name">{item.label}</span>
                {lang === item.code && <Check size={13} className="lang-option-check" />}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="lang-switcher-group" role="group" aria-label="Select portfolio language">
      <Languages size={14} className="lang-group-icon" />
      {LANGUAGES.map((item) => (
        <button
          key={item.code}
          type="button"
          onClick={() => setLang(item.code)}
          className={`lang-pill-btn ${lang === item.code ? 'active' : ''}`}
          title={item.label}
        >
          <span>{item.short}</span>
          <span className="lang-pill-label-full">· {item.label}</span>
        </button>
      ))}
    </div>
  );
}
