import { useState } from "react";
import Navber from "./components/Navber";
import Cart from "./components/Cart";




function App() {
  const [cartItems,setCartItems]=useState(["product 1","product 2","product 3","product 4"]);

  const handleProductRemove=(item)=>{
    setCartItems(cartItems.filter((product)=>product!=item));
  };
    
  return (
    <div className="m-4">
      <Navber cartItemsCount={cartItems.length } />
      <Cart cartItems={cartItems} onClear={()=>setCartItems([])} onRemove={handleProductRemove}/>
      
    </div>
  );
}

export default App;