import React from 'react'
import LandingPage from './Stores/pages/LandingPage';
import {Routes, Route } from 'react-router-dom';
import './App.css';
import MobilePage from './Stores/pages/MobilePage';
import MenPage from './Stores/pages/MenPage';
import WomanPage from './Stores/pages/WomanPage';
import Kitchen from './Stores/pages/Kitchen';
import SpeakerPage from './Stores/pages/SpeakerPage';
import FurniturePage from './Stores/pages/FurniturePage';
import FridgePage from './Stores/pages/FridgePage';
import WatchPage from './Stores/pages/WatchPage';
import Tvpage from './Stores/pages/Tvpage';
import BookPage from './Stores/pages/BookPage';
import ComputerPage from './Stores/pages/ComputerPage';
import AcPage from './Stores/pages/AcPage';
import MobileSingle from './Stores/singles/MobileSingle';
import UserCart from './Stores/UserCart';


const App=()=>{
  return(
  <>
  <Routes>
    <Route path='/' element={<LandingPage/>}/>
    <Route path='/mobiles' element={<MobilePage/>}/>
    <Route path='/men' element={<MenPage/>}/>
    <Route path='/woman' element={<WomanPage/>}/>
    <Route path='/kitchen' element={<Kitchen/>}/>
    <Route path='/speakers' element={<SpeakerPage/>}/>
    <Route path='/furniture' element={<FurniturePage/>}/>
    <Route path='/fridges' element={<FridgePage/>}/>
    <Route path='/watches' element={<WatchPage/>}/>
    <Route path='/tvs' element={<Tvpage/>}/>
    <Route path='/books' element={<BookPage/>}/>
    <Route path='/computers' element={<ComputerPage/>}/>
    <Route path='/ac' element={<AcPage/>}/>
    <Route path='/mobiles/:id' element={<MobileSingle/>}/>
    <Route path='/cart' element={<UserCart/>}/>
  
  </Routes>
  </>
  )
}
export default App;

