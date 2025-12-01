import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './Navbar'
import Home from './Home';
import About from './About';
import Portfolio from './Portfolio';
import Clients from './Clients';
import Footer from "./Footer";

function App() {
  return (
   
   <>
      <Navbar/>
      <section id="home"><Home /></section>
      <section id="about"><About /></section>
      <section id="projects"><Portfolio /></section>
      <section id="contact"><Clients/></section>
      <section id="Footer"><Footer/></section>
      </>
      
       
  
  );
}

export default App;
