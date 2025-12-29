import React, { useState } from "react";

function ChangeName(){

    const[name,setname]=useState("sara")

    const handlechange = () => {

        if (name=="sara"){
            setname("ram")
        }
        else{
            setname("sara")
        }      
                 
    }

    return(
        <div>
            <h1>name - {name}</h1>
            <button onClick={handlechange}>add</button>
        </div>
    )
}

export default ChangeName