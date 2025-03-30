import React, { useEffect, useState } from 'react';
import Header from '@/components/Header/Header.tsx';
import Footer from '@/components/Footer/Footer.tsx';
import SideBar from '@/components/SideBar/SideBar.tsx';
import { useLocation } from 'react-router-dom';

const DefaultLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();


  return (
    <div>
      <Header></Header>
      <div className="w-full flex flex-1">
        <div className="w-[280px]">
          <SideBar selected={location.pathname}/>
        </div>
        <div className="flex-1 p-[56px]">
          {children}
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default DefaultLayout;