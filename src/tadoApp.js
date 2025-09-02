import React, { useEffect, useState } from "react";
import "./tadoApp.css";
import { MdDeleteOutline } from "react-icons/md";
import { FaEdit } from "react-icons/fa";


const getArray = ()=>{
    let list = localStorage.getItem("Array")
    if(list){
        return JSON.parse(list)
    } else{
        return []
    }
}

const TadoApp = () => {
    const [data, setData] = useState("");
    const [array, setArray] = useState(getArray());
    const [id, setId] = useState(0);
    const [state, setState] = useState(false);
    const handleChange = (e) => {
        // console.log(e.target.value);
        setData(e.target.value);
    };
    const clickFunction = (e) => {
        if (!data) {
            alert("write here");
            return;
        }
        const date = new Date().getTime();
        // console.log("date", date);
        const obj = {
            id: date,
            title: data,
        };
        // console.log(obj);
        // setArray([...array, obj]);
        setArray([...array, obj]);
        setData("");
        localStorage.setItem("Array", JSON.stringify([...array, obj]));
    };
    // console.log(array);
    const deleteFunction = (id) => {
        // console.log(typeof id);
        // if(state){
        //     alert("Deletion cannot be done until edit doesn't takes place")
        //     return;
        // }
        const varaible = array.filter((val) => {
            return val.id !== id;
        });
        // console.log(varaible);
        setArray(varaible);
        localStorage.setItem("Array", JSON.stringify(varaible));
    }
    const editFunction = (i) => {
        const update = array.find((v) => {
            return v.id == i;
        })
        setData(update.title);
        setState(true);
        setId(i);
    }
    const replaceFunction = () => {
        const arr = array.map((value) => {
            if (value.id == id) {
                return { ...value, title: data }
            }
            return value
        })
        // console.log(arr);
        setArray(arr)
        setData("");
        setState(false);
        localStorage.setItem("Array", JSON.stringify(arr));
    }
    const clearFunction = () => {
        setArray([]);
    }

    return (
        <div>
            <label>Input:</label>
            <input onChange={handleChange} value={data} />
            {state ? <FaEdit onClick={replaceFunction} className="set" /> : <button onClick={clickFunction}>Add</button>}
            <button onClick={clearFunction}>Clear</button>
            <div>
                {array.map((value) => {
                    return (
                        <div className="grey">
                            {value.title}
                            <div>
                                <button disabled={state}><MdDeleteOutline onClick={() => deleteFunction(value.id)} /></button>
                                <button> <FaEdit onClick={() => editFunction(value.id)} /></button>
                            </div>

                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default TadoApp;
