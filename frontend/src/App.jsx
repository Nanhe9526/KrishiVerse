import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import Header from './Header'
import Dashboard from './Dashboard'
import LandUsePieChart from './LandPieChart'
import DashContaineer from './DashContaineer'
// import FarmDetailsForm from './FarmDetail/FarmDetail'
import LoginPage from './loginpage'
import Signup from './Signup'
import FarmContaineer from './FarmDetail/FarmContaineer'  // Add this import
import FarmDetail from './FarmDetail/FarmerForm';
import ProfitContaineer from './ProfitLoss/ProfitComponent';
import MonthlyProfitLossReport from './ProfitLoss/ProfitLoss';
import KrishiContaineer from './KrishiAi/KrishiComponent';
import InventoryContaineer from './inventory/InventoryComponent';
import Footer from './Footer'
import WeatherCard from './wheather/Wheather';

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <h1 className='m-4 text-2xl font-bold'>Dashboard</h1>
            <DashContaineer />
            <div className='flex'>
            <FarmContaineer/>
            <ProfitContaineer/>
            {/* <FarmDetail/> */}
            </div>

            <div className='flex'> 
              <KrishiContaineer/>
              <InventoryContaineer/>
            </div>
            <div className='mb-6'>
            <WeatherCard/>
            </div>
            {/* <WeatherCard/> */}
            <Footer/>
          
          </>
        } />
        {/* <Route path="/farm-details" element={<FarmDetailsForm />} /> */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route path="/form" element={<FarmDetail />} /> */}
      </Routes>
    </div>
  )
}

export default App