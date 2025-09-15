
import './App.css';

import React, { useState } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import About from './components/About';
import LoadingBar from 'react-top-loading-bar'

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import { Component } from 'react';
export default function App () {
  const pageSize = 5;
  const apiKey = process.env.REACT_APP_NEWS_API
  const [progress, setProgress] = useState(0)
 
    return (

  
 <>
   
    <Router>

    <div>
      <Navbar/>
        <LoadingBar
        height={3}
        color='#f11946'
        progress={progress} 
      />
      <Routes>
        
         <Route exact path="/"element={<News key="home"  setProgress={setProgress} pageSize={pageSize} country="us" category="general"/>}/>
         <Route exact path="/business"element={<News key="business"  setProgress={setProgress} pageSize={pageSize} country="us" category="business"/>}/>
         <Route exact path="/health"element={<News key="health"  setProgress={setProgress} pageSize={pageSize} country="us" category="health"/>}/>
         <Route exact path="/general"element={<News key="general"  setProgress={setProgress} pageSize={pageSize} country="us" category="general"/>}/>
         <Route exact path="/science"element={<News key="science"  setProgress={setProgress} pageSize={pageSize} country="us" category="science"/>}/>
         <Route exact path="/entertainment"element={<News key="entertainment"  setProgress={setProgress} pageSize={pageSize} country="us" category="entertainment"/>}/>
         <Route exact path="/sports"element={<News key="sports"  setProgress={setProgress} pageSize={pageSize} country="us" category="sports"/>}/>
         <Route exact path="/technology"element={<News key="technology"  setProgress={setProgress} pageSize={pageSize} country="us" category="technology"/>}/>
  
         <Route path='/about' element={<About/>}/>
        
      </Routes>
    </div>
    </Router>
    </>
  );
}


