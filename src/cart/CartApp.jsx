import { Trash2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";


const CartApp = () => {
    const {register,handleSubmit,formState:{errors}}=useForm();
    const [cart,setcart]=useState([]);


    //Add Item
    const addItem=(data)=>{
        const existingItem=cart.find((item)=>item.name==data.name);
        if(existingItem){
            setcart(
                cart.map((item)=>
                    item.name==data.name?
                    {...item,quantity:item.quantity+1}:item
                )
            );
        }
        else{
            setcart([...cart,{name:data.name,price:data.price,quantity:1}])

        }
    };
    //Increase Quantity
    const increaseQuantity=(name)=>{
        setcart(cart.map(item=>item.name==name?{...item,quantity:item.quantity+1}:item));
    };
    //DEcrease Quantity
    const decreaseQuantity=(name)=>{
        setcart(cart.map(item=>item.name==name?
            {...item,quantity:item.quantity-1}:item).filter(
                    (item)=>item.quantity>0
                )
        );
    };
    //Remove Item from cart
    const RemoveItem=(name)=>{
        setcart(cart.filter((item)=>item.name !=name))
    };
    //Calculate Total Price
    const totalPrice=cart.reduce(
        (total,item)=>total + item.price*item.quantity,0
    );
    return (
        <div className="w-2/3 mt-4 mx-auto bg-amber-100 rounded-lg p-6 shadow-amber-300">
            {/* Cart Item form  */}
            <form onSubmit={handleSubmit(addItem)} className="mb-4 space-y-2">
                <input {...register("name",{required:true})}type="text" placeholder="Item Name" className="border p-2 rounded w-full" />
                {errors.name && <span>This field is required</span>}
                <input {...register("price",{required:true})}type="number" placeholder="Item Price" className="border p-2 rounded w-full" />
                {errors.price && <span>This field is required</span>}
                <button className="bg-blue-400 text-white px-4 py-2 rounded w-full">Add Item</button>
            </form>
            {/* Cart Item List  */}
            {cart.length>0?(
                //cart item
                <div >
                    {cart.map((item)=>(
                        <div key={item.name}
                        className="flex justify-between items-center p-2 bg-white rounded-sm mb-2">
                            <p>{item.name}</p>
                            <p>{(item.price*item.quantity).toFixed(2)}</p>
                            <div className="flex items-center gap-2">
                                <button onClick={()=>increaseQuantity(item.name)} className="bg-green-500 rounded-sm text-white px-2 py-1">+</button>
                                <span>{item.quantity}</span>
                                <button onClick={()=>decreaseQuantity(item.name)} className="bg-red-500 rounded-sm text-white px-2 py-1">-</button>
                            </div>
                            <button onClick={()=>RemoveItem(item.name)}><Trash2/></button>
                        </div>
                    ))}
                    {/* total price  */}
                    <div className="mt-4 text-lg font-bold">Total: ${totalPrice.toFixed(2)}</div>
                </div>
            ):(
                <p>No cart item</p>
            )}

        </div>
    );
};

export default CartApp;