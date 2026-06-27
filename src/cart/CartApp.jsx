import { useForm } from "react-hook-form";


const CartApp = () => {
    const {register,handleSubmit,formState:{errors}}=useForm();
    const addItem=(data)=>{
        console.log(data);
    }
    return (
        <div className="w-2/3 mt-4 mx-auto bg-amber-100 rounded-lg p-6 shadow-amber-300">
            <form onSubmit={handleSubmit(addItem)} className="mb-4 space-y-2">
                <input {...register("name",{required:true})}type="text" placeholder="Item Name" className="border p-2 rounded w-full" />
                {errors.name && <span>This field is required</span>}
                <input {...register("price",{required:true})}type="number" placeholder="Item Price" className="border p-2 rounded w-full" />
                {errors.price && <span>This field is required</span>}
                <button className="bg-blue-400 text-white px-4 py-2 rounded w-full">Add Item</button>
            </form>
        </div>
    );
};

export default CartApp;