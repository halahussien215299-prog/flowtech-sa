'use client';

import { useEffect } from 'react';

interface CustomScriptsProps {
  headScripts?: string;
  bodyScripts?: string;
}

export default function CustomScripts({ headScripts, bodyScripts }: CustomScriptsProps) {
  useEffect(() => {
    // Inject custom head scripts safely after hydration
    if (headScripts && headScripts.trim() && !headScripts.trim().startsWith('<!--')) {
      const temp = document.createElement('div');
      temp.innerHTML = headScripts;

      Array.from(temp.childNodes).forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node as HTMLElement;
          if (el.tagName.toLowerCase() === 'script') {
            const script = document.createElement('script');
            Array.from(el.attributes).forEach((attr) => {
              script.setAttribute(attr.name, attr.value);
            });
            script.textContent = el.textContent;
            document.head.appendChild(script);
          } else {
            document.head.appendChild(el.cloneNode(true));
          }
        }
      });
    }

    // Inject custom body scripts safely after hydration
    if (bodyScripts && bodyScripts.trim() && !bodyScripts.trim().startsWith('<!--')) {
      const temp = document.createElement('div');
      temp.innerHTML = bodyScripts;

      Array.from(temp.childNodes).forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node as HTMLElement;
          if (el.tagName.toLowerCase() === 'script') {
            const script = document.createElement('script');
            Array.from(el.attributes).forEach((attr) => {
              script.setAttribute(attr.name, attr.value);
            });
            script.textContent = el.textContent;
            document.body.appendChild(script);
          } else {
            document.body.appendChild(el.cloneNode(true));
          }
        }
      });
    }
  }, [headScripts, bodyScripts]);

  return null;
}
