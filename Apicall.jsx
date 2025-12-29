import React, { useState } from "react";
import CardComp from "./CardComp";
import "./CardComp.css";

function Apicall() {
  const [apidata, setapidata] = useState([]);

  const handleapi = async () => {
    let realdata = await fetch("https://fakestoreapi.com/products");
    let data = await realdata.json();
    setapidata(data);
  };

  return (
    <div>
      <button onClick={handleapi}>add</button>


      <div className="cards">
        {apidata.map((vp) => (
          <CardComp key={vp.id} data={vp} />
        ))}
      </div>
    </div>
  );
}

export default Apicall;