import React, { useState, useEffect } from "react";
import './fetch.css';

const Fetch = () => {
  const [user, setUser] = useState([]);

  const fetchFunction = async () => {
    const url = "https://dummyjson.com/users";
    const response = await fetch(url);
    const result = await response.json();
    console.log(result.users);
    // console.log(result)
    setUser(result.users);
  };

  useEffect(() => {
    fetchFunction();
  }, []);

  return (
    <div className="container-fluid">
      <div className="row ">
        {user.map((value) => {
          console.log(value.image);
          return (
            <div className="col-md-3 ">
              <div className="card">
                <img className="img-fluid" src={value.image}></img>
                <div class="name">{value.firstName} {value.lastName} </div>
                <div className="email">{value.email}</div>
                <div className="phone">{value.phone}</div>
              </div>

            </div>
          )
        })}
      </div>
    </div >
  );
};

export default Fetch;
