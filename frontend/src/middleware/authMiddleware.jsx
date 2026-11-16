import { Navigate, Outlet } from "react-router";
import { UserContext } from "../Context/UserContext/UserContext.jsx";
import { useContext } from "react";

export const AuthMiddleware = () => {
    const { userToken } = useContext(UserContext);

    if (userToken) {
        return <Outlet />;
    } else {
        return <Navigate to="/login" replace />;
    }
};

export default AuthMiddleware;
