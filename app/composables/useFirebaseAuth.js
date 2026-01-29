import {
  signInWithPopup,
  signInWithRedirect,
  signOut,
  onAuthStateChanged,
  getRedirectResult,
  sendPasswordResetEmail,
  confirmPasswordReset,
  createUserWithEmailAndPassword,
} from "firebase/auth";

let authInitialized = false;

export const useFirebaseAuth = () => {
  const { $auth, $googleProvider, $appleProvider } = useNuxtApp();

  const user = useState("firebaseUser", () => null);
  const loading = useState("authLoading", () => true);

  // Init auth listener ONCE
  if (process.client && !authInitialized) {
    authInitialized = true;

    onAuthStateChanged($auth, (u) => {
      console.log("Auth state:", u ? u.email : "No user");
      user.value = u;
      loading.value = false;
    });

    // Handle Apple redirect result (Safari / iOS)
    getRedirectResult($auth).then((result) => {
      if (result?.user) {
        console.log("Apple redirect login:", result.user.email);
        user.value = result.user;
      }
    });
  }

  // 🔐 Google Login
  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup($auth, $googleProvider);
      user.value = result.user;
      const config = useRuntimeConfig()
      // 🔑 Get Firebase ID token
      const token = await result.user.getIdToken(true);

      // ✅ Redirect WITH token (temporary)
      window.location.href = `${config.public.dashUrl}/auth/callback?token=${token}`;

      return result.user;
    } catch (error) {
      console.error("Google login error:", error.code);
      throw error;
    }
  };
  const registerWithEmail = async (email, password) => {
    const result = await createUserWithEmailAndPassword($auth, email, password);
    await sendEmailVerification(result.user);
    user.value = result.user;
    return result.user;
  };
  // 🍎 Apple Login (Popup)
  const loginWithApple = async () => {
    try {
      const result = await signInWithPopup($auth, $appleProvider);
      user.value = result.user;
      return result.user;
    } catch (error) {
      // Popup blocked → fallback to redirect
      if (error.code === "auth/popup-blocked") {
        await signInWithRedirect($auth, $appleProvider);
      } else {
        console.error("Apple login error:", error.code);
        throw error;
      }
    }
  };
  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail($auth, email);
      return true;
    } catch (error) {
      console.error("Reset password error:", error);
      throw error;
    }
  };
  const confirmResetPassword = async (oobCode, newPassword) => {
    try {
      await confirmPasswordReset($auth, oobCode, newPassword);
      return true;
    } catch (error) {
      console.error("Confirm reset password error:", error.code);
      throw error;
    }
  };
  // 🚪 Logout
  const logout = async () => {
    await signOut($auth);
    user.value = null;
  };

  // 🔑 Token
  const getIdToken = async (forceRefresh = false) => {
    if (!user.value) return null;
    return await user.value.getIdToken(forceRefresh);
  };

  return {
    user: readonly(user),
    loading: readonly(loading),
    loginWithGoogle,
    loginWithApple,
    logout,
    getIdToken,
    resetPassword,
    confirmResetPassword,
    registerWithEmail,
  };
};
