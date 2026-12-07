
import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import eyeIcon from '../../assets/eye-solid-full.svg';
import eyeSlash from '../../assets/eye-slash-icon.png';
import './registerPage.css';

function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [accountNumber, setAccountNumber] = useState('');
  const [copied, setCopied] = useState(false);


  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch{
      setError('Unable to copy account number. Please copy it manually.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== password2) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        'http://localhost:3000/auth/register',
        { userName, email, password, password2 }
      );

      setCopied(false);
      setAccountNumber(response.data.accountNumber);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="secure-auth register-auth">

      <section className="secure-auth-visual">

        <header className="secure-brand">
          <div className="secure-brand-mark">S</div>
          <span>secure<span className="brand-highlight">fin</span></span>
        </header>

        <div className="secure-visual-content">
          <span className="secure-eyebrow">
            THE FUTURE OF DIGITAL BANKING
          </span>

          <h1>
            Money moves.<br />
            <span>Possibilities</span><br />
            follow.
          </h1>

          <p>
            Experience a smarter way to manage your money.
            Simple financial tools, seamless transactions
            and security at every step.
          </p>

          <div className="secure-visual-art">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>

            <div className="orbit-core">
              <span>S</span>
            </div>

            <div className="orbit-dot dot-one"></div>
            <div className="orbit-dot dot-two"></div>
            <div className="orbit-dot dot-three"></div>
          </div>
        </div>

        <footer className="secure-visual-footer">
          <span>© 2026 SecureFin</span>
          <span>Banking without boundaries.</span>
        </footer>
      </section>

      <main className="secure-auth-main register-auth-main">

        <header className="mobile-brand">
          <div className="secure-brand-mark">S</div>
          <span>secure<span className="brand-highlight">fin</span></span>
        </header>

        <div className="secure-register-card">

          {accountNumber ? (
            <div className="account-success">
              <span className="secure-eyebrow">WELCOME TO SECUREFIN</span>
              <h2>Account created successfully!</h2>
              <p>Your SecureFin account number is:</p>
              <h2>{accountNumber}</h2>

              <button
                type="button"
                className="account-copy-button"
                onClick={handleCopy}
                aria-live="polite"
              >
                {copied ? '✓ Copied!' : 'Copy Account Number'}
              </button>

              <p>
                Keep this number safe. You can use it to receive
                transfers from other SecureFin users.
              </p>
              <Link to="/" className="secure-submit">
                Continue to Login
              </Link>
            </div>
          ) : (
            <>
              <div className="secure-register-heading">
                <span className="secure-eyebrow">GET STARTED</span>
                <h2>Create your account</h2>
                <p>Join SecureFin and take control of your finances.</p>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="secure-field">
                  <label htmlFor="register-name">Full name</label>
                  <input
                    id="register-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="secure-field">
                  <label htmlFor="register-email">Email address</label>
                  <input
                    id="register-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="secure-field">
                  <label htmlFor="register-password">Password</label>
                  <div className="secure-password-wrapper">
                    <input
                      id="register-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="new-password"
                      required
                    />
                    <button
                      type="button"
                      className="register-password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      <img src={showPassword ? eyeSlash : eyeIcon} alt="" />
                    </button>
                  </div>
                </div>

                <div className="secure-field">
                  <label htmlFor="confirm-password">Confirm password</label>
                  <div className="secure-password-wrapper">
                    <input
                      id="confirm-password"
                      type={showPassword2 ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={password2}
                      onChange={(e) => setPassword2(e.target.value)}
                      autoComplete="new-password"
                      required
                    />
                    <button
                      type="button"
                      className="register-password-toggle"
                      onClick={() => setShowPassword2(!showPassword2)}
                      aria-label={showPassword2 ? 'Hide password' : 'Show password'}
                    >
                      <img src={showPassword2 ? eyeSlash : eyeIcon} alt="" />
                    </button>
                  </div>
                </div>

                <div className="register-terms">
                  <input type="checkbox" id="register-terms" required />
                  <label htmlFor="register-terms">
                    I agree to the{' '}
                    <Link to="/" className="secure-text-link">
                      Terms & Conditions
                    </Link>
                  </label>
                </div>

                {error && (
                  <p className="secure-error" role="alert">{error}</p>
                )}

                <button
                  className="secure-submit"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                  {!loading && <span className="submit-arrow">→</span>}
                </button>

              </form>

              <div className="secure-register-prompt">
                Already have an account?
                <Link to="/">Sign in</Link>
              </div>

              <div className="secure-login-divider"></div>

              <div className="secure-security-info">
                <span className="security-symbol">♧</span>
                Your information is protected with secure authentication.
              </div>
            </>
          )}

        </div>

        <footer className="secure-main-footer">
          © 2026 SecureFin. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

export default RegisterPage;
