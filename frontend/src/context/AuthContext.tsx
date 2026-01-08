import { createContext, useContext, useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import {getGetUserdataQueryKey, useGetUserdata, usePostSignout, UserProfile} from "../api/generated";
import {useQueryClient} from "@tanstack/react-query";

// export type User = {
//     name: string;
//     email: string;
// };

type AuthContextType = {
    user: UserProfile | null;
    isAuthenticated: boolean;
    loading: boolean;
    logout: () => void;
    signIn: (email: string, password: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {

    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("access_token") !== null
    );
    const { data: user, isLoading } = useGetUserdata({
        query: {
            enabled: isLoggedIn,
        },
    });
    const queryClient = useQueryClient();
    const { mutate: logout } = usePostSignout({
        mutation: {
            onSuccess: async () => {
                localStorage.removeItem("access_token");
                setIsLoggedIn(false);
                queryClient.removeQueries({ queryKey: getGetUserdataQueryKey() });
            }
        }
    });
    useEffect(() => {
        if (!isLoading && user === undefined) {
            localStorage.removeItem("access_token");
            setIsLoggedIn(false);
        }
    }, [user, isLoading]);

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
        localStorage.setItem("access_token", "vorhanden..."); // TODO access_token auf einen Token setzen
        setIsLoggedIn(true);
    };


    return (
        <AuthContext.Provider
            value={{
                user: user ?? null,
                isAuthenticated: user !== null && user !== undefined,
                loading: isLoading,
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