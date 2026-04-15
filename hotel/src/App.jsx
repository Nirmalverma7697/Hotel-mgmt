// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import Navbar from './Navbar'
// import { Route, Routes, useLocation } from 'react-router-dom'
// import Hero from './Hero'
// import Home from './Home'
// import Hotelcard from './Hotelcard'
// import Exclusivoffers from './Exclusivoffers'
// import Testimotion from './Testimotion'
// import Newsletter from './Newsletter'
// import Footer from './Footer'
// import Hotelslist from './Hotelslist'
// import Bookingform from './Bookingform'



// function App() {
// // yeh jab url me owner likhge to navbar hidden ho jayega

// const isownerpath=useLocation().pathname.includes("owner");

// // yeh hotellist me onlye footer dikhe or navbar ke liye to routes ka use kiya he kyoki yeh to sab me dikhega 
// const isHotelsListPath = location.pathname === "/Hotelslist" 

// return (
//     <>
// {!isownerpath && <Navbar/>}


// <div className='min-h-[70vh]'>
//   <Routes>
//     <Route path='/' element={<Home/>} />
//     <Route path='/Hotelslist' element={<Hotelslist/>}/>
//     <Route path='/Bookingform' element={<Bookingform/>}/>
//   </Routes>

// </div>

// {isHotelsListPath ? (
//         <Footer />
//       ) : (
//         <>
// < Hotelcard/>
// <Exclusivoffers/>
// <Testimotion/>
// <Newsletter/>
// <Footer/>
// </>
//       )}
//     </>
//   )
// }

// export default App


import { useLocation, Route, Routes } from 'react-router-dom';
import './App.css';

// Components
import Navbar from './Navbar';
import Hero from './Hero';
import Home from './Home';
import Hotelcard from './Hotelcard';
import Exclusivoffers from './Exclusivoffers';
import Testimotion from './Testimotion';
import Newsletter from './Newsletter';
import Footer from './Footer';
import Hotelslist from './Hotelslist';
import Bookingform from './Bookingform';
import Mybookinginfo from './Mybookinginfo';
import Admindashboard from './Admindashboard';



function App() {
  const location = useLocation();

  // Agar URL me "owner" ho to navbar hidden hoga
  const isOwnerPath = location.pathname.includes("owner");

  // Hotelslist page ke liye condition
  const isHotelsListPath = location.pathname === "/Hotelslist";

  // Mybookinginfo page ke liye condition
  const isMyBookingPath = location.pathname === "/Mybookinginfo";
  
  // admindashboard page ke liye
  const isAdmindashboardPath=location.pathname === "/Admindashboard";

  return (
    <>
      {/* Navbar hide sirf owner path me */}
      {!isOwnerPath && <Navbar />}

      <div className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Hotelslist" element={<Hotelslist />} />
          <Route path="/Bookingform" element={<Bookingform />} />
          <Route path="/Mybookinginfo" element={<Mybookinginfo />} />
          <Route path="/Admindashboard" element={<Admindashboard />} />
        </Routes>
      </div>

      {/* Footer / Cards / Extras */}
      {isHotelsListPath ? (
        <Footer />
      ) : isMyBookingPath ? null : isAdmindashboardPath ? (
        <Footer />
      ) : (
        <>
          <Hotelcard />
          <Exclusivoffers />
          <Testimotion />
          <Newsletter />
          <Footer />
        </>
      )}
    </>
  );
}

export default App;

