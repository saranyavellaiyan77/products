import { useState } from "react";
import NavbarA from "./components/NavbarA";
import NavbarB from "./components/NavbarB";
import NavbarC from "./components/NavbarC";
import NavbarD from "./components/NavbarD";
import NavbarE from "./components/NavbarE";
import NavbarF from "./components/NavbarF";
import Count from "./components/Count";
import ChangeName from "./components/ChangeName";
import Apicall from "./components/Apicall";
import CardComp from "./components/CardComp";
import LifeCycle from "./components/LifeCycle"
import Home from "./components/home";
import FormOne from "./components/FormOne";
import FormTwo from "./components/FormTwo";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {

  const[hide,sethide] = useState(true)

  const handlehide = () =>{
    sethide(false)
  }

  return (
    <div>
      {/* <NavbarA/>
      <NavbarB/>
      <NavbarC/>
      <NavbarD/>
      <NavbarE/>
      <NavbarF/> */}
      {/* <Count/> */}
      {/* <ChangeName/> */}
      {/* <Apicall/> */}
      {/* <CardComp/> */}

    {/* { hide ?<LifeCycle/> : <h1>closed</h1>  } */}

    {/* <FormOne/> */}
    <FormTwo/>

      {/* <Home /> */}
      
      {/* <button onClick={handlehide}>Logout</button> */}
    </div>
  );
}

export default App
