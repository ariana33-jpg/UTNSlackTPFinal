import { useEffect, useState, useCallback } from "react";
import { UserContext } from "./UserContext.jsx";
import { getUserProfile, updateUserProfile, deleteUserProfile } from "../../services/userService.js";

export const UserProvider = ({ children }) => {
    const [userToken, setUserToken] = useState(
        () => localStorage.getItem("auth_token") || null
    );
    const [currentUser, setCurrentUser] = useState(null);
    const [userLoading, setUserLoading] = useState(false);

    const loadUserProfile = useCallback(async (token) => {
        if (!token) {
            setCurrentUser(null);
            return;
        }
        setUserLoading(true);
        try {
            const res = await getUserProfile(token);
            if (res?.data?.user) {
                setCurrentUser(res.data.user);
            }
        } catch (err) {
            console.error("Error al cargar perfil de usuario:", err);
        } finally {
            setUserLoading(false);
        }
    }, []);

    useEffect(() => {
        if (userToken) {
            localStorage.setItem("auth_token", userToken);
            loadUserProfile(userToken);
        } else {
            localStorage.removeItem("auth_token");
            setCurrentUser(null);
        }
    }, [userToken, loadUserProfile]);

    const handleUpdateUser = async (userName) => {
        if (!userToken) return;
        const res = await updateUserProfile(userName, userToken);
        if (res?.data?.user) {
            setCurrentUser(res.data.user);
            return res.data.user;
        }
    };

    const handleDeleteUser = async () => {
        if (!userToken) return;
        await deleteUserProfile(userToken);
        setUserToken(null);
        setCurrentUser(null);
    };

    const handleLogout = () => {
        setUserToken(null);
        setCurrentUser(null);
    };

    const values = {
        userToken,
        setUserToken,
        currentUser,
        setCurrentUser,
        userLoading,
        loadUserProfile,
        handleUpdateUser,
        handleDeleteUser,
        handleLogout,
    };

    return (
        <UserContext.Provider value={values}>
            {children}
        </UserContext.Provider>
    );
};
