import React, { createContext, useContext, useState } from 'react';
import { auth, googleProvider } from '../config/firebase';
import { signInWithPopup } from 'firebase/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("user"));
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")) || null);

    const login = async (email, password) => {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);

            const res = await fetch('/login', {
                signal: controller.signal,
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            clearTimeout(timeoutId);
            const data = await res.json();
            if (data.success) {
                setIsLoggedIn(true);
                setUser(data.user);
                localStorage.setItem("user", JSON.stringify(data.user));
                return { success: true, user: data.user };
            } else {
                return { success: false, message: data.message };
            }
        } catch (error) {
            return { success: false, message: "Network Error" };
        }
    };

    const loginWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const idToken = await result.user.getIdToken();
            
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);

            // Sync with our MongoDB backend
            const res = await fetch('/api/auth/google', {
                signal: controller.signal,
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    token: idToken,
                    user: {
                        uid: result.user.uid,
                        email: result.user.email,
                        name: result.user.displayName,
                        picture: result.user.photoURL
                    }
                })
            });
            clearTimeout(timeoutId);
            const data = await res.json();
            if (data.success) {
                setIsLoggedIn(true);
                setUser(data.user);
                localStorage.setItem("user", JSON.stringify(data.user));
                return { success: true, user: data.user };
            } else {
                return { success: false, message: data.message };
            }
        } catch (error) {
            console.error("Firebase Login Error:", error.message);
            if (error.code === 'auth/configuration-not-found') {
                return { 
                    success: false, 
                    message: "Google Sign-In is not enabled in the Firebase Console. Please enable it in Authentication > Sign-in method." 
                };
            }
            return { success: false, message: error.message };
        }
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, user, login, loginWithGoogle, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
