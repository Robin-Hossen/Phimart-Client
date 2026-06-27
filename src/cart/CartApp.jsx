import { Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";


const CartApp = () => {
    const {register,handleSubmit,formState:{errors}}=useForm();
    const cart=[
        {name:"Laptop",price:250000},
        {name:"Mobile",price:1000010},
    ];
    const addItem=(data)=>{
        console.log(data);
    }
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
                            <p>{item.price}</p>
                            <div className="flex items-center gap-2">
                                <button className="bg-green-500 rounded-sm text-white px-2 py-1">+</button>
                                <span>1</span>
                                <button className="bg-red-500 rounded-sm text-white px-2 py-1">-</button>
                            </div>
                            <button><Trash2/></button>
                        </div>
                    ))}
                    {/* total price  */}
                    <div className="mt-4 text-lg font-bold">Total: 100</div>
                </div>
            ):(
                <p>No cart item</p>
            )}

        </div>
    );
};

export default CartApp;