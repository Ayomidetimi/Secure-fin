
import './mobileNavigation.css';
import homeIcon from '../../assets/home-icon.svg';
import transferIcon from '../../assets/transfer-icon.svg';
import transactionsIcon from '../../assets/transaction-icon.svg';
import cardsIcon from '../../assets/card-icon.svg';
import beneficiariesIcon from '../../assets/beneficiaries-icon.svg';
import savingsIcon from '../../assets/savings-icon.svg';
import billsIcon from '../../assets/bills-icon.svg';
import profileIcon from '../../assets/profile-icon.svg';
import settingsIcon from '../../assets/settings-icon.svg';
import logoutIcon from '../../assets/logout-icon.svg';
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';

function MobileNavigation({ isOpen, onClose }) {
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', icon: homeIcon, path: '/dashboard' },
    { name: 'Transfer', icon: transferIcon, path: '/transfer' },
    { name: 'Transactions', icon: transactionsIcon, path: '/transactions' },
    { name: 'Cards', icon: cardsIcon, path: '/cards' },
    { name: 'Beneficiaries', icon: beneficiariesIcon, path: '/beneficiaries' },
    { name: 'Savings', icon: savingsIcon },
    { name: 'Bills & Topups', icon: billsIcon },
    { name: 'Profile', icon: profileIcon },
    { name: 'Settings', icon: settingsIcon },
    { name: 'Logout', icon: logoutIcon }
  ];

  const handleLogout = async () => {
    try {
      await axios.post(
        'http://localhost:3000/auth/logout',
        {},
        { withCredentials: true }
      );

      onClose();
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="mobile-navigation">
      <button
        className="mobile-navigation-overlay"
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
      />

      <nav className="mobile-navigation-drawer">
        <div className="mobile-navigation-header">
          <div className="mobile-navigation-brand">
            <div className="brand-logo" aria-hidden="true" />
            <span>SecureFin</span>
          </div>

          <button
            className="mobile-navigation-close"
            type="button"
            onClick={onClose}
            aria-label="Close menu"
          >
            &times;
          </button>
        </div>

        <div className="mobile-navigation-links">
          {menuItems.map((item) => {
            const linkContent = (
              <>
                <img className="item-icon" src={item.icon} alt="" />
                <p>{item.name}</p>
              </>
            );

            if (item.name === 'Logout') {
              return (
                <button
                  className="sidebar"
                  key={item.name}
                  onClick={handleLogout}
                  type="button"
                >
                  {linkContent}
                </button>
              );
            }

            if (item.path) {
              return (
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `sidebar${isActive ? ' sidebar-active' : ''}`
                  }
                  key={item.name}
                  onClick={onClose}
                >
                  {linkContent}
                </NavLink>
              );
            }

            return (
              <div className="sidebar" key={item.name}>
                {linkContent}
              </div>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default MobileNavigation;
