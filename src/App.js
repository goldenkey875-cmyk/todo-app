import logo from './logo.svg';
import './App.css';
import Change from './component';
import './colorCom.css'
import { useEffect, useState } from 'react';
import Form from './form';
import Formprac from './formprac';
import HookUseEffect from './hookUseEffect';
import Fetch from './fetch';
import 'bootstrap/dist/css/bootstrap.min.css';
import ApiProduct from './apiProduct';
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import ProductDetail from './productDetail';
import TadoApp from './tadoApp';
import TadoAppPrac from './tadoAppPrac';
import BioProvider from './contextApi';
import Home from './contextApi/home';
import About from './contextApi/about';



function App() {

  return (
    <div >
      {/* <Change/> */}
      {/* <Form/> */}
      {/* <Formprac/> */}
      {/* <HookUseEffect/> */}
      {/* <Fetch/> */}
      {/* <ApiProduct /> */}
      <Router>
        <Routes>
          <Route path="/" element={<ApiProduct />} />
          <Route path="/productdetail/:id" element={<ProductDetail />} />
          
        </Routes>
      </Router>
      {/* <TadoApp/> */}
      {/* <TadoAppPrac /> */}
      {/* <BioProvider>
<Home/>
<About/>
      </BioProvider> */}

    </div>
  );
}

export default App;
