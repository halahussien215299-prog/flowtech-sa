import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileTabBar from '@/components/layout/MobileTabBar';
import ScrollProgressBar from '@/components/common/ScrollProgressBar';
import BackToTop from '@/components/common/BackToTop';
import FloatingContact from '@/components/common/FloatingContact';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1 pb-20 md:pb-0">
        {children}
      </main>
      <Footer />
      <MobileTabBar />
      <BackToTop />
      <FloatingContact />
    </div>
  );
}
