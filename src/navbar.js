import React, {useEffect} from 'react'

const Navbar = ({color}) => {
    useEffect(()=>{
            console.log("hey welcomedsdfsfsfdsfsd to my page")
        },[])

    //  useEffect(()=>{
    //         console.log("hey welcome to my page")
    //     })

     useEffect(()=>{
            console.log("color was changed")
        },[color])
  return (
    <div>i am a navbar of {color}</div>
  )
}

export default Navbar