import React,{useState} from "react";

function Count(){


    const[count,setcount] = useState(1)


    function handleadd(){
        //  console.log("sara");
        setcount(count+1)
         
    }


    return(
        <div>
            <h1>Count -{count}</h1>
            <button onClick={handleadd}>add</button>
        </div>
    )
     
}

export default Count