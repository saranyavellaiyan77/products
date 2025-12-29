import React, { useEffect,useState } from "react";
import CardComp from "./CardComp";


function LifeCycle (){
         const [apidata, setapidata] = useState([]);

         const[count, setcount] = useState(0)
         const[cart, setcart] = useState(2)
         
        useEffect(()=>{
        // handleget()
        handleapi()
        return()=>{
            console.log("data cleared")
        }    },[count,cart] )
        
          const handleapi = async () => {
            let realdata = await fetch("https://fakestoreapi.com/products");
            let data = await realdata.json();
            setapidata(data);
          };

        // const handleget =()=>{
        //     console.log("sara");
        // }

    return(
        <div>
            <h1>what is lifeCycle</h1>

             <div className="cards">
                    {apidata.map((vp) => (
                      <CardComp key={vp.id} data={vp} />
                    ))}
              </div>
        </div>
    )
}

export default LifeCycle