'use client';

import React, { useState, useEffect, useRef } from 'react';

interface AnimatedCounterProps {
  value: string | number;
  duration?: number;
  className?: string;
}

export default function AnimatedCounter({
  value,
  duration = 1800,
  className = '',
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState<string>('0');
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLSpanElement | null>(null);

  const safeVal = value === undefined || value === null || value === 'undefined' ? '85+' : String(value);

  // Check if string contains comma separators
  const hasComma = safeVal.includes(',');
  const cleanedVal = safeVal.replace(/,/g, '');

  // Extract prefix, numeric target, suffix
  const match = cleanedVal.match(/^([^0-9.]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);

  const prefix = match ? match[1] : '';
  const numericTarget = match ? parseFloat(match[2]) : NaN;
  const suffix = match ? match[3] : '';
  const hasDecimals = match && match[2].includes('.');
  const decimalPlaces = hasDecimals && match ? match[2].split('.')[1].length : 0;

  useEffect(() => {
    if (isNaN(numericTarget)) {
      setDisplayValue(safeVal);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          startCounting();
        }
      },
      { threshold: 0.15 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [numericTarget, hasAnimated, safeVal]);

  const startCounting = () => {
    const startTime = performance.now();

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease out quartic
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const current = numericTarget * easeProgress;

      let formattedNumber: string;
      if (hasDecimals) {
        formattedNumber = current.toFixed(decimalPlaces);
      } else {
        const rounded = Math.round(current);
        formattedNumber = hasComma ? rounded.toLocaleString('en-US') : String(rounded);
      }

      setDisplayValue(`${prefix}${formattedNumber}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        setDisplayValue(safeVal);
      }
    };

    requestAnimationFrame(frame);
  };

  return (
    <span
      ref={elementRef}
      className={`inline-block font-mono tracking-tight transition-all duration-300 will-change-transform ${
        hasAnimated ? 'scale-100 opacity-100' : 'scale-95 opacity-90'
      } ${className}`}
    >
      {hasAnimated ? displayValue : (isNaN(numericTarget) ? safeVal : `${prefix}0${suffix}`)}
    </span>
  );
}
