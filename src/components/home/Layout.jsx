import React from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import Header from '../../common/Header';
import AllHeader from '../../common/AllHeader';
import Footer from './Footer';

const Layout = () => {
  const location = useLocation();
 const isHomePage = location.pathname === '/' ;
  
  return (
    <div className="min-h-screen bg-gray-50">  
      {isHomePage ? <Header /> : <AllHeader />}
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;