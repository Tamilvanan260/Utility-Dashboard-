import { useState } from "react";
import img1 from "../assets/image/logo.png"


function Counter() {

    const [count, setcount] = useState(0)

    const Increment = () => {
        setcount(count + 1)
    }
    const Decrement = () => {
        if (count > 0) {
            setcount(count - 1)
        }
    }
    const Reset = () => {

        setcount(0)
    }


    return (
        
        <div className="card">
            <div className="box1" >
                <img className="logo" src={img1} alt="logo"></img>
                <h2>Counter Application</h2>
            </div>
            <div className="box2">
                <div className="count">
                    <h1 className="value" >{count}</h1>
                    <p className="p">Current Count</p>
                </div>

                {
                    <p className={count === 0 ? "warning" : "warning hidden"}>Minimum Limit reached</p>
                }
                <div className="btns">
                    <button className="btn1" onClick={Increment}>Increment (+)</button>
                    <button className="btn2" onClick={Reset}>Reset</button>
                    <button className="btn3" onClick={Decrement}>Decrement (-)</button>
                </div>
            </div>

        </div>
    )

}


export default Counter;