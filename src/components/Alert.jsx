import { useState } from "react";



const Alert = ({color="info",childrean}) => {
    const [visible,setVisible]=useState(true)
    const alertStyles={
        success:"bg-green-100 text-green-700 border-green-500",
        error:"bg-red-100 text-red-700 border-red-500",
        warning:"bg-yellow-100 text-yellow-700 border-yellow-500",
        info:"bg-blue-100 text-blue-700 border-blue-500",
    };
    if(!visible)return null;

    return (
        <div className={'flex items-center justify-between rounded-b-sm p-4 ${alertStyles[color]}'}>
            <span>{childrean}</span>
            <button onClick={()=>setVisible(false)}>x</button>
        </div>
    );
};

export default Alert;