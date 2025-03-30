import Footer from '@/components/Footer';
import React from 'react';
import FloatingContact from './components/FloatingContact';
import Header from '@/components/Header/Header';

const FloatContactLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Header></Header>
      {children}
      <FloatingContact />
      <Footer></Footer>
    </div>
  );
};

export default FloatContactLayout;
