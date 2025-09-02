import React from 'react'

const Display = ({ object }) => {
    console.log(object);
    return (
        <div>
            <div>firstName: {object.firstName}</div>
            <div>lastName: {object.lastName}</div>
            <div>Email: {object.Email}</div>
            <div>Gender: {object.Gender}</div>
        </div>
    )
}

export default Display