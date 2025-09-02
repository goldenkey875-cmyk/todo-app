import React, { useState, useEffect } from "react";
import axios from "axios";
import "./apiProduct.css";
import { Link, useNavigate, } from "react-router-dom";

const ApiProduct = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const axiosFunction = async () => {
        const url = "https://fakestoreapi.com/products";
        const result = await axios.get(url);
        console.log(result.data);
        setData(result.data);
    };
    useEffect(() => {
        axiosFunction();
    }, []);
   

    return (
        <div>
            <div class="container">
                {/* <button onClick={()=> navigate("/productDetail")}>linking by using navigate</button>
      <Link to="/productDetail">linking by using link</Link> */}
                <div class="row">
                    {data.map((value) => {
                        return (
                            <div class="col-md-3">
                                {/* <Link  to="/productDetail"> */}
                                <div class="card" onClick={() => navigate("/productDetail/" + value.id)}>
                                    <img className=" image" src={value.image}></img>
                                    <div>{value.title}</div>
                                    <div>{value.price}</div>
                                    <div>{value.description}</div>
                                </div>
                                {/* </Link> */}
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
};

export default ApiProduct;
