import React from 'react'
import './App.css'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'

import { Routes, Route } from 'react-router-dom'
import { useState } from 'react';
import Addimg from './components/Addimg.jsx'
import Navbar from './components/Navbar.jsx';
import Gallery from './components/Gallery.jsx'
import Home from './components/Home.jsx'

export default function App() {
  const [images, setImages] = useState([]);


  const addImage = (img) => {
    const newImage = { ...img, id: Date.now() }; // unique id
    setImages((prev) => [...prev, newImage]);
  };

  const deleteImage = (id) => {
    setImages((prev) => prev.filter(img => img.id !== id));
  };

  const updateImage = (id, updatedData) => {
    setImages(prev =>
      prev.map(img =>
        img.id === id ? { ...img, ...updatedData } : img
      )
    );
  };
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/addimg' element={<Addimg addImage={addImage} />}></Route>
        <Route path='/gallery' element={<Gallery images={images}
          deleteImage={deleteImage}
          updateImage={updateImage} />}></Route>
      </Routes>




    </>
  )
}
