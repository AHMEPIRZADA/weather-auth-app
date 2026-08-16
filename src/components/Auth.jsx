import React, { useState } from 'react';
import { auth, googleProvider } from '../firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup 
} from 'firebase/auth';
import { FcGoogle } from 'react-icons/fc';
import styles from './Auth.module.css';

const Auth = ({ onLoginSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Email/Password Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      if (onLoginSuccess) onLoginSuccess();
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''));
    }
  };

  // Google Sign-In Handler
  const handleGoogleSignIn = async () => {
    setError('');
    try {
      await signInWithPopup(auth, googleProvider);
      if (onLoginSuccess) onLoginSuccess();
    } catch (err) {
      setError(err.message.replace('firebase: ', ''));
    }
  };

  return (
    <div className={styles.container}>
      {/* Left Side - Form Section */}
      <div className={styles.leftSection}>
        <div className={styles.brandHeader}>
          <h1 className={styles.logoName}>Ahmed</h1>
        </div>

        <div className={styles.formWrapper}>
          <div className={styles.iconCircle}>
            <span className={styles.sunIcon}>☀️</span>
          </div>

          <h2 className={styles.title}>
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h2>

          {error && <div className={styles.errorMessage}>{error}</div>}

          {/* Google Sign-In Button */}
          <button type="button" className={styles.googleBtn} onClick={handleGoogleSignIn}>
            <FcGoogle className={styles.googleIcon} />
            <span>Continue with Google</span>
          </button>

          <div className={styles.divider}>
            <span>or</span>
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleSubmit} className={styles.form}>
            <input
              type="email"
              className={styles.input}
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              className={styles.input}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" className={styles.submitBtn}>
              {isSignUp ? 'Sign Up' : 'Continue'}
            </button>
          </form>

          <p className={styles.termsText}>
            By continuing, you agree to our <u>Terms</u> and <u>Privacy Policy</u>.
          </p>

          <p className={styles.toggleText}>
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <span onClick={() => { setIsSignUp(!isSignUp); setError(''); }}>
              {isSignUp ? 'Sign in' : 'Sign up'}
            </span>
          </p>
        </div>
      </div>

      {/* Right Side - Video Section */}
      <div className={styles.rightSection}>
        <video className={styles.bgVideo} autoPlay loop muted playsInline>
          <source src="/bg-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className={styles.videoOverlay}></div>
      </div>
    </div>
  );
};

export default Auth;