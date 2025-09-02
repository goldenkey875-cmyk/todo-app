import React, { useState, useEffect } from 'react'
import Navbar from './navbar';

const HookUseEffect = () => {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState(0);

  const countFunction = () => {
    setCount(count + 1);
  }

  // useEffect(()=>{
  //     alert("hey welcome to my page")
  // },[])

  useEffect(() => {
    console.log("count was changed")
    setColor(color + 1)
  }, [count])

  useEffect(() => {
   
  })

  //  useEffect(()=>{
  //     alert("color was changed")
  // },[color])

  return (
    <div>
      <button onClick={countFunction}>count is {count}</button>
      <Navbar color={"navy" + "blue" + color} />
    </div>
  )
}

export default HookUseEffect