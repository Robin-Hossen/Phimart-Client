

const Cart = ({cartItems,onClear,onRemove}) => {
    return (
        <div>
            <ul className="m-5 list-disc">
                {cartItems.map((item)=>(
                    <li onClick={()=>onRemove(item)} key={item}>{item}</li>
                ))}
            </ul>
            <button onClick={onClear} className="bg-blue-500 text-white rounded-sm p-2 mt2">clear cart </button>
        </div>
    );
};

export default Cart;