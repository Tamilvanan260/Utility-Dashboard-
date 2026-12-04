import { useState } from "react";
import img1 from "../assets/image/logo.png"

function RandomNumber() {

    const [random,setrandom] =useState(null)

    const genrand=()=>{
        setrandom(Math.floor(Math.random()*100))
    }

    return (
        <div className="card">
            <div className="box3" >
                <img className="logo" src={img1} alt="logo"></img>
                <h2>Random Number Generator</h2>
            </div>
            <div>
                <div className="count">
                    {
                        random === null ? <p className="num">No Number Generator yet</p>:
                        <h1 className="random">{random}</h1>
                    }
                    
                </div>
                <div className="btns" >
                    <button onClick={genrand} className="btnrand">Generator Random Number</button>
                </div>
            </div>

        </div>
    )

}

export default RandomNumber;