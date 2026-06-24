import { useState } from "react";

const List = () => {
    const [message, setMessage] = useState("");

    const DisplayDate = () => {
            setMessage(new Date().toLocaleString());
    };

const WelcomeMessage = () => {
        setMessage("Welcome to jungle!!");
    };

const DeleteMessage = () => {
        setMessage("");
    };

    return (
        <div>
            <h1 className="text-blue-500 font-extrabold">Hello Everyone</h1>

            <div className="flex justify-between p-3">
                <p className="font-serif underline" onClick={WelcomeMessage}>
                    Nice to see you
                </p>
            </div>

            <button onClick={DisplayDate}>Time</button>
            {/* This part is called conditional rendering in React. */}
            {/* If message has a value, show this JSX. If message is empty, show nothing. */}
            {/* if message has nothing then call useState("") */}
            {message && (
                <div className="flex justify-between items-center p-3 mt-4 text-white font-bold bg-blue-600">
                <p>{message}</p>
                <button onClick={DeleteMessage} className="text-red-700">x</button>
                </div>
            )}
        </div>
    );
};

export default List;