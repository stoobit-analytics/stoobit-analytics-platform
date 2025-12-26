import { createContext, useContext, useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";

export type User = {
    name: string;
    email: string;
};

type AuthContextType = {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    logout: () => void;
    signIn: (email: string, password: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        authenticatedFetch(backendURL + "/userdata")
            .then(r => {
                if (!r.ok) throw new Error();
                return r.json();
            })
            .then(data => {
                setUser({
                    name: data.name,
                    email: data.email,
                });
            })
            .catch(() => {
                setUser(null);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const signIn = async (email: string, password: string) => {
        const basicAuth = "Basic " + btoa(`${email}:${password}`);

        const res = await fetch(backendURL + "/signin", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": basicAuth,
            },
            credentials: "include",
        });

        if (!res.ok) throw new Error("signin failed");

        const userRes = await authenticatedFetch(backendURL + "/userdata");
        if (!userRes.ok) throw new Error("userdata failed");
        const data = await userRes.json();

        setUser({
            name: data.name,
            email: data.email,
        });
    };


    const logout = async () => {
        try {
            const res = await fetch(backendURL + "/signout", {
                method: "POST",
                credentials: "include",
            });

            if (!res.ok) {
                console.error("Logout failed");
            }

            setUser(null);
        } catch (err) {
            console.error("Error during logout:", err);
            setUser(null);
        }
    };


    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: user !== null,
                loading,
                logout,
                signIn,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth outside provider");
    return ctx;
}