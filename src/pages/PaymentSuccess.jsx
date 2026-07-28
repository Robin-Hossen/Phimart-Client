import { Link } from "react-router";


const PaymentSuccess = () => {
    return (
        <div>
            Payment success return to <Link to="/dashboard"className="text-blue-500">Dashboard</Link>
        </div>
    );
};

export default PaymentSuccess;