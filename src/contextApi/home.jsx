import React, { useContext } from 'react'
import { BioContext } from '.'

const Home = () => {
    const {myName,myAge,gender}=useContext(BioContext)
  return (
    <div >
        <h1>Hello This is home component My name is {myName}.I am {myAge} yrs old. {gender}</h1>
    </div>
  )
}

export default Home