
import EyeSolidIcon from '../../assets/eye-solid-full.svg';
import EyeSlashIcon from '../../assets/eye-slash-icon.png';
import NairaIcon from '../../assets/naira-icon.svg';
import { useState, useEffect } from 'react';
import axios from 'axios';
import './dashboardDisplay.css';

function DashboardDisplay() {
  const [viewBalance, setViewBalance] = useState(true);
  const [accountNumber, setAccountNumber] = useState('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const seeBalance = () => {
    setViewBalance(!viewBalance);
  };

  useEffect(() => {
    const getAccountDetails = async () => {
      try {
        const response = await axios.get(
          'http://localhost:3000/auth/dashboard',
          { withCredentials: true }
        );

        setAccountNumber(response.data.user.accountNumber);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load account details'
        );
      } finally {
        setLoading(false);
      }
    };

    getAccountDetails();
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError('Unable to copy account number');
    }
  };

  return (
    <div className="dashboard-display-container">
      <div className="left-display">
        <div className="total-balance">
          <p>Total Balance</p>
          <button
            className="hide-balance-button"
            type="button"
            onClick={seeBalance}
            aria-label={viewBalance ? "Hide balance" : "Show balance"}
          >
            <img
              className="hide-balance-icon"
              src={viewBalance ? EyeSolidIcon : EyeSlashIcon}
              alt=""
            />
          </button>
        </div>

        <div className="amount">
          <img className="total-naira" src={NairaIcon} alt="" />
          {viewBalance ? (
            <div className="total-balance-amount">
              <p>250,000.00</p>
            </div>
          ) : (
            <div className="hide-balance" aria-label="Balance hidden">
              <span>••••••</span>
            </div>
          )}
        </div>

        <div className="available-balance">
          <p>Available Balance</p>
          <div className="available-amount">
            <img className="available-naira" src={NairaIcon} alt="" />
            {viewBalance ? (
              <div className="available-balance-amount">
                <p>250,000.00</p>
              </div>
            ) : (
              <div className="hide-balance" aria-label="Balance hidden">
                <span>••••••</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="right-display">
        <div className="add-money">Add Money</div>
        <div className="send-money">Send Money</div>
      </div>

      <div className="dashboard-account-number">
        <div className="account-number-details">
          <p>My Account Number</p>

          {loading ? (
            <span>Loading...</span>
          ) : error ? (
            <span>{error}</span>
          ) : (
            <strong>{accountNumber}</strong>
          )}
        </div>

        {!loading && accountNumber && (
          <button
            type="button"
            className="dashboard-copy-button"
            onClick={handleCopy}
          >
            {copied ? '✓ Copied!' : 'Copy'}
          </button>
        )}
      </div>
    </div>
  );
}

export default DashboardDisplay;
