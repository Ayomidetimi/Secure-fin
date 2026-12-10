import { useState } from 'react';
import DashboardSideBar from './dashboardSideBar';
import DashboardHeader from './dashboardHeader.jsx';
import DashboardDisplay from './dashboardDisplay.jsx';
import DashboardQuickActions from './dashboardQuickActions.jsx';
import DashboardTransactions from '../transactionsPage/dashboardTransactions.jsx';
import MobileNavigation from '../../components/mobileNavigation/mobileNavigation.jsx';
import './dashboardPage.css';

function DashboardPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openMobileMenu = () => {
    setIsMobileMenuOpen(true);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="dashboard-container">
      <aside className="app-sidebar-shell">
        <DashboardSideBar />
      </aside>

      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
      />

      <div className="main-container">
        <DashboardHeader onMenuClick={openMobileMenu} />
        <DashboardDisplay />
        <DashboardQuickActions />
        <DashboardTransactions limit={3} showViewAll />
      </div>
    </div>
  );
}

export default DashboardPage;
