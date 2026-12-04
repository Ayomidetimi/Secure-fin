
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import './LoginPage.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(
        'http://localhost:3000/auth/login',
        { email, password },
        { withCredentials: true }
      );

      if (response.data.status === 'success') {
        navigate('/dashboard');
      } else {
        setError(response.data.message || 'Unable to sign in.');
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Invalid email or password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="secure-auth">

      {/* BRAND PANEL */}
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

      {/* LOGIN PANEL */}
      <section className="secure-auth-main">

        <div className="mobile-brand">
          <div className="secure-brand-mark">S</div>
          <span>secure<span className="brand-highlight">fin</span></span>
        </div>

        <div className="secure-login-card">

          <div className="secure-login-heading">
            <span className="secure-eyebrow">
              YOUR FINANCIAL SPACE
            </span>

            <h2>Welcome back.</h2>

            <p>
              Sign in to continue to your SecureFin account.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="secure-field">
              <label htmlFor="login-email">Email address</label>

              <input
                id="login-email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="secure-field">
              <label htmlFor="login-password">Password</label>

              <div className="secure-password-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="secure-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="secure-forgot-row">
              <Link to="/" className="secure-text-link">
                Forgot password?
              </Link>
            </div>

            {error && (
              <div className="secure-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="secure-submit"
              disabled={loading}
            >
              <span>{loading ? 'Signing in...' : 'Sign in to SecureFin'}</span>
              
            </button>

          </form>

          <div className="secure-register-prompt">
            New to SecureFin?
            <Link to="/register"> Create an account</Link>
          </div>

          <div className="secure-login-divider"></div>

          <div className="secure-security-info">
            <span className="security-symbol">✧</span>
            <span>Your financial information deserves protection.</span>
          </div>

        </div>

        <footer className="secure-main-footer">
          <span>SecureFin is currently under development.</span>
        </footer>

      </section>

    </main>
  );
}

export default LoginPage;
