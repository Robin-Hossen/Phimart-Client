
import { useState } from "react";
import Alert from "./Alert";
import Button from "./Button";

const PlayWithButton=()=>{

    const handleClick=()=> console.log("button Clicked");
    const [alertVisible,setAlertVisible]=useState(false);
    return(
            <div>
                {alertVisible &&(
                    <Alert color="success">You Have Clicked Button</Alert>

                )}
                <button handleClick={()=>setAlertVisible(true)}>Click Me</button>
            </div>
    );
};
export default PlayWithButton;