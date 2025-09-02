import React from 'react'

const Displayprac = ({ object }) => {
    console.log("object",object);
    
    return (
        <div>
            <div>FirstName: {object.firstName}</div>
            <div>LastName:{object.lastName}</div>
            <div>Email:{object.email}</div>
            <div>Gender:{object.gender}</div>
        </div>
    )
}

export default Displayprac