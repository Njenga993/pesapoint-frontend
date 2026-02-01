import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { FiUser, FiLock, FiAlertCircle, FiEye, FiEyeOff } from "react-icons/fi";
import styles from "./Login.module.css";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await login(username, password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginCard}>
        <div className={styles.cardHeader}>
          <div className={styles.logoContainer}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>POS</span>
            </div>
            <h1 className={styles.brandName}>Point of Sale</h1>
          </div>
          <p className={styles.subtitle}>Sign in to access your dashboard</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          {error && (
            <div className={styles.errorContainer}>
              <FiAlertCircle className={styles.errorIcon} />
              <p className={styles.error}>{error}</p>
            </div>
          )}

          <div className={`${styles.inputGroup} ${focusedField === 'username' ? styles.focused : ''}`}>
            <div className={styles.inputIcon}>
              <FiUser />
            </div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onFocus={() => setFocusedField('username')}
              onBlur={() => setFocusedField('')}
              required
              className={username ? styles.hasValue : ''}
            />
            <div className={styles.inputBorder}></div>
          </div>

          <div className={`${styles.inputGroup} ${focusedField === 'password' ? styles.focused : ''}`}>
            <div className={styles.inputIcon}>
              <FiLock />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField('')}
              required
              className={password ? styles.hasValue : ''}
            />
            <button
              type="button"
              className={styles.passwordToggle}
              onClick={togglePasswordVisibility}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
            <div className={styles.inputBorder}></div>
          </div>

          <div className={styles.formOptions}>
            <label className={styles.checkboxContainer}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className={styles.checkmark}></span>
              Remember me
            </label>
            <a href="#" className={styles.forgotPassword}>
              Forgot password?
            </a>
          </div>

          <button type="submit" disabled={loading} className={styles.submitButton}>
            {loading ? (
              <div className={styles.spinnerContainer}>
                <div className={styles.spinner}></div>
                <span>Logging in...</span>
              </div>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <div className={styles.cardFooter}>
          <p className={styles.copyright}>
            © 2024 POS System. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}