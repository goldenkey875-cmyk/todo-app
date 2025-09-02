import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import axios from "axios";

const ProductDetail = () => {
  const [productDetail, setProductDetail] = useState({})
  const param = useParams();
  console.log(param.id);
  const url = (`https://fakestoreapi.com/products/${param.id}`)
  const productDetailFunction = async () => {
    const detail = await axios(url);
    console.log(detail.data);
    setProductDetail(detail.data);
  }
  useEffect(() => {
    productDetailFunction();
  }, [])
  return (
    <div>
      Product detail page
      <div className="card">
        <img src={productDetail.image} />
        {productDetail.description}
        <div>{productDetail.id}</div>
        <div>{productDetail.price}</div>
        <div>{productDetail.rating?.rate}</div>
        <div>{productDetail.rating?.count}</div>
        <div>{productDetail.title}</div>
      </div>
    </div>
  )
}


export default ProductDetail