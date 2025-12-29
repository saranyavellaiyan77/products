import React, { useState } from "react";
import { useForm } from "react-hook-form";
import pandyaaaa from "../assets/pandyaaaa.jpg";

export default function FormTwo() {

    const { handleSubmit, register, watch, formState: { errors }, } = useForm()

    const handlestore = (data) => {
        console.log("data", data);

    }
    // console.log(errors,"errors")
    return (
        <div>

            <h1>Form 2</h1>

            <form>
                <label>Name :</label>
                <input  {...register("name", { required: true, maxlength: 20 })} placeholder="Enter" />
                <br />
                <br />

                <label>Age :</label>
                <input {...register("age")} placeholder="Enter age" />
                <br />
                <br />
                <button className="btn btn-primary" onClick={handleSubmit(handlestore)}>submit</button>
            </form>
            <div class="card" style={{ width: "18rem" }}>
                <img src={pandyaaaa} class="card-img-top" alt="..." />
                <div class="card-body">
                    <h5 class="card-title">pandyaaaa</h5>
                    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href="#" class="btn btn-primary">Go somewhere</a>
                </div>
            </div>

        </div>
    )
}