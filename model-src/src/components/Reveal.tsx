import { ReactNode, useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * حاوية ظهور تدريجي آمنة عند التمرير (transform + opacity فقط، مرة واحدة لكل عنصر):
 * - يبقى المحتوى ظاهراً بالكامل إن تعطّل الجافاسكربت أو IntersectionObserver
 * - تحترم prefers-reduced-motion: reduce بعرض فوري دون حركة
 */
export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const hasObserver = typeof IntersectionObserver !== 'undefined';

    if (prefersReduced || !hasObserver) {
      document.documentElement.classList.remove('flow-motion-ready');
      setVisible(true);
      return;
    }

    document.documentElement.classList.add('flow-motion-ready');

    // إن كان العنصر ظاهراً أصلاً عند التحميل الأوّلي نعرضه مباشرة بلا وميض
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      setVisible(true);
      return;
    }

    setVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`flow-reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
