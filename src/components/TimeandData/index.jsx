import React, {useState,useEffect} from "react";
import './timeAndData.scss';

const TimeAndData = ()=>{

    // gat a date and time for enployees
    function getCurrentDataTime(){
        // date
        const now =new Date();
        const day = String(now.getDate()).padStart(2,'0');
        const month = String(now.getMonth() +1).padStart(2,0);
        const year = String(now.getFullYear()).slice(-2);
        
        // time
        const hours = String(now.getHours()).padStart(2,'0');
        const minutes = String(now.getMinutes()).padStart(2,'0');

        return `📅 ${day}.${month}.${year} - ⏱️ ${hours}:${minutes}`;

    }
    // save date in a state 
    const [timeString,setTimeString] = useState(getCurrentDataTime());
    // update date every 20 second
    useEffect(()=>{
        const interval = setInterval(()=>{
            setTimeString(getCurrentDataTime())
        },10000);

        return ()=> clearInterval(interval)
    },[])

    return (
        <div className="header-time">
            <span>{timeString}</span>
        </div>
    )
}

export default TimeAndData;