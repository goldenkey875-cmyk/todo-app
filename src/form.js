
import React, { useState } from 'react'
import Display from './display';

const Form = () => {
    const [fname, setFname] = useState("");
    const [lname, setLname] = useState("");
    const [email, setEmail] = useState("");
    const [gender, setGender] = useState("");
    const [obj, setObject] = useState({});
    const handleFirstName = (event) => {
        setFname(event.target.value);


    }

    const handleLastName = (event) => {
        setLname(event.target.value);


    }

    const handleEmail = (event) => {
        setEmail(event.target.value);


    }

    const handleGender = (event) => {
        setGender(event.target.value);
    }

    const onClickFunction = () => {
        // console.log(fname);
        // console.log(lname);
        // console.log(email);
        // console.log(gender);
        let object = {
        firstName: fname,
        lastName: lname,
        Email:email,
        Gender: gender,
    };
    // console.log(object)
    setObject(object);
    }
    
   
    return (
        <div>
            <div >
                <label for="fname">First name:</label><br />
                <input type="text" id="fname" name="fname" value={fname} onChange={handleFirstName} /><br />
                <label for="lname">Last name:</label><br />
                <input type="text" id="lname" name="lname" value={lname} onChange={handleLastName} /><br />
                <label for="fname">Email:</label><br />
                <input type="email" id="email" name="email" value={email} onChange={handleEmail} /><br />
                <label for="lname">Gender:</label><br />
                <input type="radio" id="gender" name="gender" value="male" onChange={handleGender} />Male<br />
                <input type="radio" id="gender" name="gender" value="female" onChange={handleGender} />Female<br />
                <button onClick={onClickFunction}>Submit</button>
                <Display object={obj} />
            </div>
        </div>
    )
}

export default Form