import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SyncLoader } from "react-spinners";



//componets
import Home from './Home';
import NavBar from './NavBar';
import StatsSection from "./StatsSection";

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";



const App = () => {

//بيفعّل حالة التحميل عند تشغيل الكومبوننت ويوقفها بعد ثانية واحدة.

const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, [])
  return (
   <BrowserRouter>

  
    {loading ?                                       // بحيث صفحة  loading تظهر قبل home                  
        <div className="preloaderr">
          <SyncLoader color={'#15055fff'} loading={loading} height={100} margin={10} />
        </div> :
        <>
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />} />

          
            
          </Routes>
        </>
      }
   
   
   
   </BrowserRouter>
  )
}

export default App