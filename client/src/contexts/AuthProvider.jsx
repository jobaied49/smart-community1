import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import { AuthContext } from "./AuthContext";
import axios from "axios";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  const register = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);

  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  const logout = () => signOut(auth);

  const googleLogin = () =>
    signInWithPopup(auth, new GoogleAuthProvider());

  const githubLogin = () =>
    signInWithPopup(auth, new GithubAuthProvider());

  const updateUserProfile = (name, photo) =>
    updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Always set user first — never sign out automatically
        setUser(currentUser);

        // 🔥 Firebase ID Token
        const token = await currentUser.getIdToken();

        try {
          const res = await axios.get(
            `${import.meta.env.VITE_API_URL}/users/${currentUser.email}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          setUserRole(res.data?.role || "resident");
        } catch {
          // If DB call fails, default to resident — don't sign out
          setUserRole("resident");
        }
      } else {
        setUser(null);
        setUserRole(null);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        userRole,
        loading,
        register,
        login,
        logout,
        googleLogin,
        githubLogin,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}