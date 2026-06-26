import axios from "axios";
import { useEffect, useState } from "react";


const APIFetch = () => {
    const [users,setUsers]=useState([])
    const [error,setError]=useState("")
    

    useEffect(()=>{
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then((data)=>setUsers(data.data))
            .catch((err)=>setError(err.message));
    },[]);
    return (
        <div className="m-5">
            {error &&<p className="bg-red-700 text-white">{error}</p>}
            <ul className="list-disc m-3">
                {users.map((user)=>(
                    <li key={user.id}>
                        {user.name}
                        <p>{user.email}</p>
                    </li>
                ))}

            </ul>
        </div>
    );
};

export default APIFetch;