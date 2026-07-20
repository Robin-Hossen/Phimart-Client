import { useContext } from "react";
import CartContext from "../context/CartContex";


const useCartContext = () => {
    return useContext(CartContext);
};

export default useCartContext;