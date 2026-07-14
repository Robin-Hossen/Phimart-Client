
import useAuthContext from "../hooks/useAuthContext";


const Login = () => {
    const {loginUser}=useAuthContext();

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