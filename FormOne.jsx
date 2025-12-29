import React, { useState } from "react";

export default function FormOne() {

    const [name, setname] = useState("")


    const handlename = (e) => {
        console.log(e.target.value)

        setname(e.target.value)
    }

    return (
        <div>

            <h1>Form</h1>

            <form>
                <label>Name :</label>
                <input onChange={handlename} placeholder="Enter" />
                <br />
                <br />
                <button>submit</button>
                {name}
            </form>

        </div>
    )
}