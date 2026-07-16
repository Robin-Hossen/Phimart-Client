import { Navigate } from "react-router";
import useAuthContext from "../hooks/useAuthContext";


const PrivateRoute = ({children}) => {
    const {user}=useAuthContext();
    if (user==null) return <p className="px-2 text-pink-500 w-3xl py-4 bg-green-400">loading...</p>;
    return user ? children: <Navigate to="/login"></Navigate>
        
    
};

export default PrivateRoute;