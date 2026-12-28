import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'فلو ديزاين | Flow Design — تصميم يُصان',
  description: 'فلو ديزاين: تصميم وتنفيذ داخلي في الرياض، واجهات ومساحات خضراء وهارد سكيب واستشارات. تصميم يُصان — نصمم ليعيش وننفذ ليُصان. واتساب 0568514702.',
  keywords: ['فلو ديزاين', 'Flow Design', 'تصميم وتنفيذ', 'تصميم داخلي الرياض', 'واجهات', 'مساحات خضراء', 'هارد سكيب', 'استشارات تصميم'],
  alternates: { canonical: 'https://www.flow-sd.com/flow-design' },
  openGraph: {
    title: 'فلو ديزاين | Flow Design — تصميم يُصان',
    description: 'تصميم وتنفيذ في الرياض. نصمم ليعيش وننفذ ليُصان.',
    url: 'https://www.flow-sd.com/flow-design',
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function FlowDesignLayout({ children }: { children: React.ReactNode }) {
  return children;
}
