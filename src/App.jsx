import React from 'react'

import Love from './Love'
import Gallery from './components/gallery/Gallery'
import Surprize from './components/gallery/Surprize'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
const App = () => {
  return (
    <>
     <Router>
      <Routes>
        <Route path="/" element={<Love/>}/>
        <Route path="/gallery" element={<Gallery/>}/>
        <Route path="/surprise" element={<Surprize/>}/>
       
      </Routes>
     </Router>
    
    
    </>
  )
}

export default App