import Header from '@/components/Header/Header.tsx';
import SideBar from '@/components/SideBar/SideBar.tsx';
import { useLocation } from 'react-router-dom';
import Footer from '@/components/Footer';

const DefaultLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col lg:flex-row">
        <div className="lg:sticky lg:top-0 lg:h-screen w-full lg:w-[280px]">
          <SideBar selected={location.pathname} />
        </div>
        <div className="flex-1 p-3 lg:p-[56px]">{children}</div>
      </div>
      <Footer />
    </div>
  );
};

export default DefaultLayout;
