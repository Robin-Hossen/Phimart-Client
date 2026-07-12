import { useEffect, useState } from "react";


const DiscountTimer = () => {
    const targetDate= new Date().getTime() + 25 * 24 * 60 * 60 * 1000; // Set target date to 25 days from now
    const getTimeRemaining = () => {
        const now = new Date().getTime();
        const timeRemaining = targetDate - now;
        return{
            days: Math.floor(timeRemaining / (1000 * 60 * 60 * 24)),
            hours: Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            minutes: Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60)),
            seconds: Math.floor((timeRemaining % (1000 * 60)) / 1000)
        }
    };

    const [timeRemaining, setTimeRemaining] =useState(getTimeRemaining());
    useEffect(() => {
        const interval = setInterval(() => {
            setTimeRemaining(getTimeRemaining());
        }, 1000);

        return () => clearInterval(interval);// Cleanup interval on component unmount 
    }, []);
    
    return (
        <div className="flex justify-center md:justify-start items-center gap-4 my-4 text-lg font-semibold">
                        <div>
                            <span className="text-2xl font-bold text-pink-400">{timeRemaining.days}</span>
                            <br/>
                            days
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-pink-400">{timeRemaining.hours}</span>
                            <br/>
                            Hrs
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-pink-400">{timeRemaining.minutes}</span>
                            <br/>
                            Mins
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-pink-400">{timeRemaining.seconds}</span>
                            <br/>
                            Secs
                        </div>
                        
        </div>
    );
};

export default DiscountTimer;