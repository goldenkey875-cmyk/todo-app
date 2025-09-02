import { useState } from "react"


export default function Change() {
     let [color, setColor] = useState("")
    const changeColor = (type) => {
       setColor(type)
    }
    return (
        <div className={color} >
            <button onClick={() => changeColor("black")}>black</button>
            <button onClick={() => changeColor("red")}>red</button>
            <button onClick={() => changeColor("blue")}>blue</button>
            <button onClick={() => changeColor("yellow")}>yellow</button>
            <button onClick={() => changeColor("green")}>green</button>
        </div>
    )
}