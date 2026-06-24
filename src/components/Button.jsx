const Button = ({ handleClick, color,children }) => {
  const colorStyle = {
    success: "bg-green-500",
    primary:"bg-blue-500",
    warning:"bg-yellow-500",
    danger:"bg-red-500",
    info: "bg-green-700",
  };

  return (
    <button
      className={`p-3 m-3 text-white rounded-sm ${colorStyle[color]}`}
      onClick={handleClick}
    >
      {children}
    </button>
  );
};

export default Button;