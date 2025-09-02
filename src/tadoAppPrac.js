import React, { useState } from 'react'
import './tadoAppPrac.css'
import { RiDeleteBin5Fill } from "react-icons/ri";
import { MdOutlineEditNote } from "react-icons/md";
import { CiEdit } from "react-icons/ci";

const getItemFunction = () => {
    const gettingArray = localStorage.getItem("Array");
    if (gettingArray) {
        return JSON.parse(gettingArray);
    }
    else {
        return [];
    }

}


const TadoAppPrac = () => {
    const [state, setState] = useState(false);
    const [data, setData] = useState("");
    const [array, setArray] = useState(getItemFunction());
    const [id, setId] = useState(0);

    const handleInputOnChangeFunction = (e) => {
        setData(e.target.value);
    }

    const handleAddButtonOnClickFunction = () => {
        const time = new Date().getTime();
        const object = {
            id: time,
            text: data,
        };
        setArray([...array, object]);
        setData("");
        localStorage.setItem("Array", JSON.stringify([...array, object]));
    }
    const delIconClickFunction = (id) => {
        if (state) {
            alert("no deletion can be done");
            return;
        }
        const filterArray = array.filter((val) => {
            return val.id !== id;
        })
        setArray(filterArray);
        localStorage.setItem("Array", JSON.stringify(filterArray));
    }

    const editIconClickFunction = (id) => {
        const update = array.find((v) => {
            return v.id == id;
        })
        setData(update.text);
        setState(true);
        setId(id);
    }
    const handleEditIconFunctionOnInput = () => {
        const updatedArray = array.map((val) => {
            if (val.id == id) {
                return { ...val, text: data }
            }
            return val;
        })
        setArray(updatedArray);
        setState(false);
        setData("");
        localStorage.setItem("Array", JSON.stringify(updatedArray));
    }
    const clearAllFunction = () => {
        setArray([]);
    }


    return (
        <div>
            <label>Give any input:</label>
            <input onChange={handleInputOnChangeFunction} value={data} />
            {state ? <CiEdit onClick={handleEditIconFunctionOnInput} /> : <button onClick={handleAddButtonOnClickFunction}>Add</button>}
            <button onClick={clearAllFunction}>Clear All</button>

            {array.map((value) => {
                return (
                    <div class="inputBorder flex">
                        {value.text}
                        <div>
                            <button ><RiDeleteBin5Fill onClick={() => delIconClickFunction(value.id)} /></button>
                            <button><MdOutlineEditNote onClick={() => editIconClickFunction(value.id)} /></button>
                        </div>
                    </div>
                )
            })}


        </div>
    )
}

export default TadoAppPrac