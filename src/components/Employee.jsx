import { useState } from "react";


const Employee = () => {
    const employeeArr=[
        {name:"john",age:30},
        {name:'doe',age:20},
    ];
    const [employee,setEmployee]=useState(employeeArr);
    const handleClick=()=>{
        setEmployee(
            employee.map((emp)=>(emp.name==="john"?{...emp,age:50}:emp))
        );
    }
    return (
        <div className="m-3">
            <ul>
                {employee.map((emp,index)=>(
                    <li className="text-amber-800 font-bold" key={index}>Name:{emp.name} Age:{emp.age}</li>
                ))}
            </ul>
            <button onClick={handleClick} className="bg-blue-950 text-white p-2 rounded-sm mt-2">click to update</button>
        </div>
    );
};

export default Employee;