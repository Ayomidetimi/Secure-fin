
import bellIcon from '../../assets/bell-icon.svg';
import './dashboardHeader.css';

function DashboardHeader({ onMenuClick }) {
  return (
    <div className="dashboard-header-container">
      <div className="header-left-group">
        <button
          className="mobile-menu-button"
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <span />
          <span />
          <span />
        </button>

        <div className="left-section">
          <div>Good morning,</div>
          <p>Abdul Rahman</p>
        </div>
      </div>

      <div className="right-section">
        <img src={bellIcon} alt="" />
        <div>AR</div>
      </div>
    </div>
  );
}

export default DashboardHeader;
