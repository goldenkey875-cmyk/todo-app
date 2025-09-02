import React, { useState } from 'react'
import Displayprac from './displayprac';


const Formprac = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        gender: "",
    })

    const [obj, setObj] = useState({});
    const handleChange = (e) => {
        let { name, value } = e.target
        setFormData((pre) => (
            {
                ...pre,
                [name]: value
            }
        ))
    }

    const onClickFunction = () => {
        // setObj(formData);
        localStorage.setItem("Formdata", JSON.stringify(formData));
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            gender: "",
        })
         localStorage.setItem("firstName",formData.firstName);
         localStorage.setItem("lastName",formData.lastName);
         localStorage.setItem("email",formData.email);
         localStorage.setItem("Gender",formData.gender);

    }
    const getDataFunction=()=>{
        const userData=localStorage.getItem("Formdata");
        console.log(JSON.parse(userData));
        setObj(JSON.parse(userData));

    }
    const removeFunction=()=>{
      localStorage.removeItem("firstName");
    }
    const clearFunction=()=>{
      localStorage.clear();
    }

    return (
        <div>
            <div>
                <label for="firstName">First name:</label><br />
                <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} /> <br />
                <label for="lname">Last name:</label><br />
                <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} /> <br />
                <label for="lname">Email:</label><br />
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} /> <br />
                <label for="lname">Gender:</label><br />
                <input type="radio" id="gender" name="gender" value="male" onChange={handleChange} />Male <br />
                <input type="radio" id="gender" name="gender" value="Female" onChange={handleChange} />Female <br />
                <button onClick={onClickFunction} >LogIn</button>
                <button onClick={getDataFunction}>Show</button>
                <button onClick={removeFunction}>Remove</button>
                <button onClick={clearFunction}>Clear</button>

                {/* <Displayprac object={obj} /> */}
            </div>
            <Displayprac object={obj}  />

        </div>
    )
}

export default Formprac