/* ========================================
   Sri Lakshmi Fresh Milk - Firebase Auth
   Email/Password Authentication
   ======================================== */

const firebaseConfig = {
    apiKey: "AIzaSyAgpoFk0-Jjnia6jnpKkt1uHi-1LFI9XLc",
    authDomain: "sri-lakshmi-fresh-milk.firebaseapp.com",
    projectId: "sri-lakshmi-fresh-milk",
    storageBucket: "sri-lakshmi-fresh-milk.firebasestorage.app",
    messagingSenderId: "872300422764",
    appId: "1:872300422764:web:7ab3d7c9594839ccbfda49",
    measurementId: "G-TE6QWRGW7P"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// ===== AUTH LOADING OVERLAY =====
function showAuthLoading() {
    if (document.getElementById('auth-loading-overlay')) return;
    const overlay = document.createElement('div');
    overlay.id = 'auth-loading-overlay';
    overlay.innerHTML = `
        <div style="
            position:fixed; top:0; left:0; width:100%; height:100%;
            background:rgba(255,255,255,0.95); z-index:99999;
            display:flex; align-items:center; justify-content:center;
            flex-direction:column; gap:16px;
        ">
            <div style="
                width:48px; height:48px; border:4px solid #e5e7eb;
                border-top-color:#16a34a; border-radius:50%;
                animation:authSpin 0.7s linear infinite;
            "></div>
            <p style="color:#666; font-size:0.95rem;">Loading...</p>
        </div>
    `;
    const style = document.createElement('style');
    style.textContent = '@keyframes authSpin{to{transform:rotate(360deg)}}';
    document.head.appendChild(style);
    document.body.appendChild(overlay);
}

function hideAuthLoading() {
    const overlay = document.getElementById('auth-loading-overlay');
    if (overlay) overlay.remove();
}

// ===== REGISTER =====
async function registerUser(email, password, displayName) {
    try {
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        await userCredential.user.updateProfile({ displayName: displayName });
        return { success: true, user: userCredential.user };
    } catch (error) {
        return { success: false, error: getErrorMessage(error.code) };
    }
}

// ===== LOGIN =====
async function loginUser(email, password) {
    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        return { success: true, user: userCredential.user };
    } catch (error) {
        return { success: false, error: getErrorMessage(error.code) };
    }
}

// ===== LOGOUT =====
async function logoutUser() {
    try {
        await auth.signOut();
        window.location.href = 'login.html';
    } catch (error) {
        console.error('Logout error:', error);
    }
}

// ===== AUTH GUARD (for protected pages) =====
function requireAuth() {
    showAuthLoading();
    return new Promise((resolve) => {
        auth.onAuthStateChanged((user) => {
            hideAuthLoading();
            if (!user) {
                window.location.href = 'login.html';
            } else {
                resolve(user);
            }
        });
    });
}

// ===== REDIRECT IF ALREADY LOGGED IN =====
function redirectIfLoggedIn() {
    auth.onAuthStateChanged((user) => {
        if (user) {
            window.location.href = 'dashboard.html';
        }
    });
}

// ===== GET CURRENT USER =====
function getCurrentUser() {
    return auth.currentUser;
}

// ===== AUTH-AWARE NAVBAR =====
function updateNavForAuth() {
    auth.onAuthStateChanged((user) => {
        const loginBtn = document.querySelector('.nav-right a[href="login.html"]');
        if (loginBtn && user) {
            loginBtn.textContent = 'Dashboard';
            loginBtn.href = 'dashboard.html';
        }
    });
}

// ===== ERROR MESSAGES =====
function getErrorMessage(errorCode) {
    switch (errorCode) {
        case 'auth/email-already-in-use':
            return 'This email is already registered. Please login instead.';
        case 'auth/invalid-email':
            return 'Please enter a valid email address.';
        case 'auth/weak-password':
            return 'Password must be at least 6 characters long.';
        case 'auth/user-not-found':
            return 'No account found with this email. Please register first.';
        case 'auth/wrong-password':
            return 'Incorrect password. Please try again.';
        case 'auth/invalid-credential':
            return 'Invalid email or password. Please try again.';
        case 'auth/too-many-requests':
            return 'Too many failed attempts. Please try again later.';
        case 'auth/network-request-failed':
            return 'Network error. Please check your internet connection.';
        default:
            return 'An error occurred. Please try again.';
    }
}

// ===== SHOW MESSAGE HELPER =====
function showAuthMessage(elementId, message, isError = true) {
    const el = document.getElementById(elementId);
    if (el) {
        el.textContent = message;
        el.className = `auth-message ${isError ? 'error' : 'success'}`;
        el.style.display = 'block';
    }
}
