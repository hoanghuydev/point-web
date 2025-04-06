import React, { useEffect, useState } from 'react';

interface ResponsiveWrapperProps {
  children: React.ReactNode;
  mobileBreakpoint?: number;
}

export const useResponsive = (mobileBreakpoint = 768) => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const isMobile = windowWidth < mobileBreakpoint;

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return { windowWidth, isMobile };
};

const ResponsiveWrapper: React.FC<ResponsiveWrapperProps> = ({
  children,
  mobileBreakpoint = 768,
}) => {
  const { isMobile } = useResponsive(mobileBreakpoint);

  return (
    <div className={isMobile ? 'mobile-view' : 'desktop-view'}>{children}</div>
  );
};

export default ResponsiveWrapper;
