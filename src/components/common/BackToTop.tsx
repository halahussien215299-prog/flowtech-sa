'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      title="الرجوع للأعلى"
      aria-label="الرجوع للأعلى"
      className="fixed bottom-20 sm:bottom-8 right-4 sm:right-6 z-40 p-3 rounded-full bg-[#0D2137] text-white shadow-xl border border-white/20 hover:bg-[#075985] hover:scale-110 active:scale-95 transition-[transform,opacity] duration-300 animate-fadeIn"
    >
      <ArrowUp className="w-5 h-5 stroke-[2]" />
    </button>
  );
}
