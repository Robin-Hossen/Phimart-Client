// eslint-disable-next-line react/prop-types
const Button = ({ handleClick, color,children }) => {
  const colorStyle = {
    success: "bg-green-500 text-white",
    primary:"bg-blue-500 text-white",
    warning:"bg-yellow-500 text-white",
    danger:"bg-red-500 text-white",
    info: "bg-green-700 text-white",
  };

  return (
    <button
      className={`p-3 m-3  rounded-sm ${colorStyle[color]}`}
      onClick={handleClick}
    >
      {children}
    </button>
  );
};

export default Button;