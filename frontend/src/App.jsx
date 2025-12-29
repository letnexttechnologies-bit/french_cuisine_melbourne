import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Footer from './components/Footer'
import Northmelbourne from './components/Northmelbourne';
import Southyarra from './components/Southyarra';
import Cookingschool from './components/Cookingschool';
import Friendsandfamily from './components/Friendsandfamily';
import Catering from './components/Catering';
const App = () => {
  return (
    <Router> 
        <Routes>
          <Route path="/" element={<Home />} />        
          <Route path="/footer" element={<Footer/>} />
          <Route path="/northmelbourne" element={<Northmelbourne/>} />
          <Route path="/southyarra" element={<Southyarra/>} />
          <Route path="/cookingschool" element={<Cookingschool/>} />
          <Route path="/friendsandfamily" element={<Friendsandfamily/>} />
          <Route path="/catering" element={<Catering/>} />
          
        </Routes>  
      <Footer/>
    </Router>
  );
};

export default App;