
import { CircleX } from 'lucide-react';//React Icons ar jonne use kora hoise

// eslint-disable-next-line react/prop-types
const Alert = ({ color, children, onClose }) => {
  const alertStyle = {
    success: "bg-green-500 text-white border-green-500",
    warning: "bg-yellow-500 text-white border-yellow-500",
    error: "bg-red-500 text-white border-red-500",
    info: "bg-cyan-700 text-white border-cyan-500",
  };

  return (
    <div className={`flex items-center justify-between rounded-sm p-4 ${alertStyle[color]}`}>
      <span>{children}</span>
      <button onClick={onClose}>
        <CircleX color="red"/>
      </button>
    </div>
  );
};

export default Alert;