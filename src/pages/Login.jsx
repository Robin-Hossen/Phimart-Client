import { useContext } from "react";
import AuthContext from "../context/AuthContext";



const Login = () => {
    const {loginUser}=useContext(AuthContext);

    return (
        <div>
            <h1>This is login Page</h1>
            <button className="btn btn-secondary"
                onClick={()=>loginUser("robinhossen@gmail.com","123456")}
            >
                    Click To login
            </button>
        </div>
    );
};

export default Login;