import React, { useContext } from 'react'
import { BioContext } from '.'

const About = () => {
    const {myName,myAge}=useContext(BioContext);
  return (
    <div>
<h2>{myName}</h2>
<h2>{myAge}</h2>
    </div>
  )
}

export default About