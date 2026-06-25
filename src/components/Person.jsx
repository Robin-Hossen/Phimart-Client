import { useState } from "react";


const Person = () => {
    const [person,setPerson]=useState({//useState ar vtore value assign kora hoi:oigula person ar vtore store thake
        firstName:"john",
        lastName:"y",
        email:"jkj@mail.com",
        address:{
            city:"popoa",
            state:"kjdj",
        },
    })
    const handleClick=()=>{
        const newPerson={
            ...person,address:{
                ...person.address,
                city:"pabna",
                state:"rajshahi",
            },
        };
        setPerson(newPerson);//ar maddhome useState ar value update kora hoi
    };
    
    return (
        <div className="m-5">
            <h1>{person.firstName} {person.lastName} {person.email}</h1>
            <p>{person.address.city},{person.address.state}</p>
            <button onClick={handleClick} className="px-3 py-2 bg-blue-500 text-white rounded-sm">click me</button>
        </div>
    );
};

export default Person;