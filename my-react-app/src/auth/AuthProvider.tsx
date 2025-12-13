import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

type User = { id: string; email: string } | null;

type AuthContextType = {
    user: User;
    loading: boolean;
    signIn: (email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
    signUp: (email: string, password: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Example: on mount, try to fetch current user (backend should read cookie)
    useEffect(() => {
        (async () => {
            try {
                const res = await fetch("/api/me", { credentials: "include" });
                if (res.ok) {
                    const data = await res.json();
                    setUser({ id: data.id, email: data.email });
                }
            } catch (e) {
                // ignore
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const signIn = async (email: string, password: string) => {
        const res = await fetch("/api/login", {
            method: "POST",
            credentials: "include", // important if backend sets cookie
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        if (!res.ok) throw new Error("Invalid credentials");
        const data = await res.json();
        setUser({ id: data.id, email: data.email });
        navigate("/dashboard");
    };

    const signUp = async (email: string, password: string) => {
        const res = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        if (!res.ok) throw new Error("Registration failed");
        // after successful registration either auto-login or ask to verify email
        await signIn(email, password);
    };

    const signOut = async () => {
        await fetch("/api/logout", { method: "POST", credentials: "include" });
        setUser(null);
        navigate("/");
    };

    return (
        <AuthContext.Provider value={{ user, loading, signIn, signOut, signUp }}>
            {children}
        </AuthContext.Provider>
    );
};
