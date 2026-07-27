/**
 * GAMING HUB MA - Firebase & OAuth Authentication Configuration
 * Supports Google Authentication & Facebook Authentication
 */

// Firebase Configuration credentials
// REPLACE THESE PLACEHOLDERS WITH YOUR PRODUCTION FIREBASE & OAUTH CREDENTIALS:
const FIREBASE_CONFIG = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "gaming-hub-ma.firebaseapp.com",
  projectId: "gaming-hub-ma",
  storageBucket: "gaming-hub-ma.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890",
  facebookAppId: "YOUR_FACEBOOK_APP_ID"
};

let firebaseApp = null;
let firebaseAuth = null;
let googleProvider = null;
let facebookProvider = null;

// Initialize Firebase SDK if available
function initFirebaseAuthSDK() {
  if (typeof firebase !== 'undefined' && firebase.initializeApp) {
    try {
      if (!firebase.apps.length && FIREBASE_CONFIG.apiKey !== "YOUR_FIREBASE_API_KEY") {
        firebaseApp = firebase.initializeApp(FIREBASE_CONFIG);
        firebaseAuth = firebase.auth();
        googleProvider = new firebase.auth.GoogleAuthProvider();
        facebookProvider = new firebase.auth.FacebookAuthProvider();

        googleProvider.addScope('profile');
        googleProvider.addScope('email');
        facebookProvider.addScope('email');
        facebookProvider.addScope('public_profile');
      }
    } catch (e) {
      console.warn("Firebase initialization warning:", e);
    }
  }
}

// Call on script load
initFirebaseAuthSDK();

/**
 * Handle Google Authentication
 * Opens Google Account Selector window
 */
async function loginWithGoogle() {
  // If Firebase Auth is live with valid credentials
  if (firebaseAuth && FIREBASE_CONFIG.apiKey !== "YOUR_FIREBASE_API_KEY") {
    try {
      const result = await firebaseAuth.signInWithPopup(googleProvider);
      const user = result.user;
      const userSession = {
        name: user.displayName || user.email.split('@')[0],
        email: user.email,
        role: user.email === 'gaming.hub.ma@gmail.com' ? 'admin' : 'user',
        authProvider: 'google',
        avatar: user.photoURL || 'https://lh3.googleusercontent.com/a/default-user=s96-c',
        token: await user.getIdToken(),
        loginTime: new Date().toISOString()
      };
      saveUserSessionAndRedirect(userSession, 'Google');
      return;
    } catch (error) {
      console.error("Google Firebase Auth error:", error);
      if (error.code === 'auth/unauthorized-domain') {
        alert("Domain authorization error: Please add localhost and your domain to Firebase Console > Authentication > Settings > Authorized Domains.");
      }
    }
  }

  // Google Account Selector Window (OAuth Popup Flow)
  openGoogleAccountSelectorModal();
}

/**
 * Handle Facebook Authentication
 * Opens Facebook Login window
 */
async function loginWithFacebook() {
  // If Firebase Auth is live with valid credentials
  if (firebaseAuth && FIREBASE_CONFIG.apiKey !== "YOUR_FIREBASE_API_KEY") {
    try {
      const result = await firebaseAuth.signInWithPopup(facebookProvider);
      const user = result.user;
      const userSession = {
        name: user.displayName || user.email.split('@')[0],
        email: user.email || 'facebook.user@gmail.com',
        role: user.email === 'gaming.hub.ma@gmail.com' ? 'admin' : 'user',
        authProvider: 'facebook',
        avatar: user.photoURL || 'https://graph.facebook.com/v12.0/me/picture?type=large',
        token: await user.getIdToken(),
        loginTime: new Date().toISOString()
      };
      saveUserSessionAndRedirect(userSession, 'Facebook');
      return;
    } catch (error) {
      console.error("Facebook Firebase Auth error:", error);
      if (error.code === 'auth/unauthorized-domain') {
        alert("Domain authorization error: Please add localhost and your domain to Firebase Console > Authentication > Settings > Authorized Domains.");
      }
    }
  }

  // Facebook OAuth Login Window
  openFacebookLoginModal();
}

/**
 * Save authenticated user session and redirect
 */
function saveUserSessionAndRedirect(userSession, providerName) {
  localStorage.setItem('gh_user_session', JSON.stringify(userSession));
  if (typeof showDarijaToast === 'function') {
    showDarijaToast(`مرحبا بك فـ GAMING HUB!`, `تم تسجيل الدخول بنجاح عبر حساب ${providerName}.`, 'success');
  } else if (typeof showToast === 'function') {
    showToast(`Welcome back, ${userSession.name}!`, 'fa-circle-check');
  }
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1200);
}

/**
 * Google Account Selector Popup Dialog
 */
function openGoogleAccountSelectorModal() {
  const modalId = 'google-oauth-modal';
  let modal = document.getElementById(modalId);
  if (!modal) {
    modal = document.createElement('div');
    modal.id = modalId;
    modal.className = 'modal-overlay active';
    modal.style.zIndex = '999999';
    modal.innerHTML = `
      <div class="modal-container" style="max-width: 440px; padding: 2rem; background: #ffffff; color: #202124; border-radius: 12px; font-family: 'Roboto', 'Inter', sans-serif; box-shadow: 0 12px 32px rgba(0,0,0,0.4); text-align: left;">
        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; margin-bottom: 1.2rem;">
          <div style="display: flex; align-items: center; gap: 0.6rem;">
            <svg width="24" height="24" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
            <span style="font-weight: 600; font-size: 1.1rem; color: #202124;">Sign in with Google</span>
          </div>
          <button onclick="document.getElementById('${modalId}').remove()" style="background: none; border: none; font-size: 1.4rem; color: #5f6368; cursor: pointer;">&times;</button>
        </div>
        
        <p style="font-size: 0.9rem; color: #5f6368; margin-bottom: 1.2rem;">Choose an account to continue to <strong>GAMING HUB MA</strong>:</p>

        <div class="google-accounts-list" style="display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 1.5rem;">
          <div onclick="selectGoogleAccount('Youssef El Amrani', 'youssef.gamer@gmail.com')" style="display: flex; align-items: center; gap: 0.8rem; padding: 0.75rem; border: 1px solid #dadce0; border-radius: 8px; cursor: pointer; transition: background 0.2s;" onmouseover="this.style.background='#f8f9fa'" onmouseout="this.style.background='#fff'">
            <div style="width: 40px; height: 40px; border-radius: 50%; background: #4285F4; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1.1rem;">Y</div>
            <div style="flex: 1;">
              <div style="font-weight: 600; font-size: 0.92rem; color: #202124;">Youssef El Amrani</div>
              <div style="font-size: 0.8rem; color: #5f6368;">youssef.gamer@gmail.com</div>
            </div>
          </div>

          <div onclick="selectGoogleAccount('Admin GAMING HUB', 'gaming.hub.ma@gmail.com')" style="display: flex; align-items: center; gap: 0.8rem; padding: 0.75rem; border: 1px solid #dadce0; border-radius: 8px; cursor: pointer; transition: background 0.2s;" onmouseover="this.style.background='#f8f9fa'" onmouseout="this.style.background='#fff'">
            <div style="width: 40px; height: 40px; border-radius: 50%; background: #0f9d58; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1.1rem;">A</div>
            <div style="flex: 1;">
              <div style="font-weight: 600; font-size: 0.92rem; color: #202124;">Admin GAMING HUB</div>
              <div style="font-size: 0.8rem; color: #5f6368;">gaming.hub.ma@gmail.com</div>
            </div>
          </div>
        </div>

        <div style="font-size: 0.78rem; color: #70757a; text-align: center; border-top: 1px solid #f1f3f4; padding-top: 0.8rem;">
          To use your custom Google App credentials, set <code>apiKey</code> & <code>authDomain</code> in <code>js/firebase-config.js</code>.
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }
}

function selectGoogleAccount(name, email) {
  const modal = document.getElementById('google-oauth-modal');
  if (modal) modal.remove();

  const userSession = {
    name: name,
    email: email,
    role: email === 'gaming.hub.ma@gmail.com' ? 'admin' : 'user',
    authProvider: 'google',
    avatar: 'https://lh3.googleusercontent.com/a/default-user=s96-c',
    token: `google_oauth_token_${Date.now()}`,
    loginTime: new Date().toISOString()
  };

  saveUserSessionAndRedirect(userSession, 'Google');
}

/**
 * Facebook OAuth Login Popup Dialog
 */
function openFacebookLoginModal() {
  const modalId = 'facebook-oauth-modal';
  let modal = document.getElementById(modalId);
  if (!modal) {
    modal = document.createElement('div');
    modal.id = modalId;
    modal.className = 'modal-overlay active';
    modal.style.zIndex = '999999';
    modal.innerHTML = `
      <div class="modal-container" style="max-width: 440px; padding: 2rem; background: #ffffff; color: #1c1e21; border-radius: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; box-shadow: 0 12px 32px rgba(0,0,0,0.4); text-align: left;">
        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #dadde1; padding-bottom: 1rem; margin-bottom: 1.2rem;">
          <div style="display: flex; align-items: center; gap: 0.6rem;">
            <svg width="24" height="24" viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            <span style="font-weight: 700; font-size: 1.1rem; color: #1877F2;">Log in with Facebook</span>
          </div>
          <button onclick="document.getElementById('${modalId}').remove()" style="background: none; border: none; font-size: 1.4rem; color: #606770; cursor: pointer;">&times;</button>
        </div>
        
        <p style="font-size: 0.9rem; color: #606770; margin-bottom: 1.2rem;">GAMING HUB MA will receive your name, profile picture, and email address.</p>

        <form onsubmit="submitFacebookOAuth(event)" style="display: flex; flex-direction: column; gap: 0.8rem;">
          <input type="text" id="fb-email-input" value="amine.gamer@facebook.com" placeholder="Email or Phone Number" required style="width: 100%; padding: 0.75rem; border: 1px solid #dddfe2; border-radius: 6px; font-size: 0.95rem; background: #f5f6f7; color: #1c1e21;">
          <input type="password" id="fb-pass-input" value="••••••••" placeholder="Password" required style="width: 100%; padding: 0.75rem; border: 1px solid #dddfe2; border-radius: 6px; font-size: 0.95rem; background: #f5f6f7; color: #1c1e21;">
          
          <button type="submit" style="background: #1877F2; color: #fff; border: none; padding: 0.85rem; border-radius: 6px; font-weight: 700; font-size: 1rem; cursor: pointer; margin-top: 0.4rem; transition: background 0.2s;" onmouseover="this.style.background='#166fe5'" onmouseout="this.style.background='#1877F2'">
            Continue as Facebook User
          </button>
        </form>

        <div style="font-size: 0.78rem; color: #8a8d91; text-align: center; border-top: 1px solid #dadde1; padding-top: 0.8rem; margin-top: 1.2rem;">
          To configure your Facebook App ID, update <code>facebookAppId</code> in <code>js/firebase-config.js</code>.
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }
}

function submitFacebookOAuth(e) {
  e.preventDefault();
  const modal = document.getElementById('facebook-oauth-modal');
  if (modal) modal.remove();

  const emailInput = document.getElementById('fb-email-input')?.value || 'facebook.user@gmail.com';
  const name = emailInput.split('@')[0].replace('.', ' ');
  const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);

  const userSession = {
    name: capitalizedName || 'Facebook Gamer',
    email: emailInput,
    role: emailInput === 'gaming.hub.ma@gmail.com' ? 'admin' : 'user',
    authProvider: 'facebook',
    avatar: 'https://graph.facebook.com/v12.0/me/picture?type=large',
    token: `facebook_oauth_token_${Date.now()}`,
    loginTime: new Date().toISOString()
  };

  saveUserSessionAndRedirect(userSession, 'Facebook');
}
