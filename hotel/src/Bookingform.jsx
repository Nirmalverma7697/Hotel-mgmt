// // import React from 'react'
// // import './App.css'

// // const Bookingform = () => {
// //   return (
// //     <>
// //      <section className="hotel-form-section">
// //       <h1 className="form-title">Hotel Booking Form</h1>
// //       <form className="hotel-form">
        
// //         <label htmlFor="fullname">Full Name</label>
// //         <input
// //           type="text"
// //           id="fullname"
// //           name="fullname"
// //           placeholder="Enter your full name"
// //           required
// //         />

// //         <label htmlFor="email">Email</label>
// //         <input
// //           type="email"
// //           id="email"
// //           name="email"
// //           placeholder="Enter your email"
// //           required
// //         />

// //         <label htmlFor="phone">Phone Number</label>
// //         <input
// //           type="tel"
// //           id="phone"
// //           name="phone"
// //           pattern="[0-9]{10}"
// //           maxLength={10}
// //           placeholder="Enter your phone number"
// //           required
// //         />

// //         <label htmlFor="checkin">Check-in Date</label>
// //         <input type="date" id="checkin" name="checkin" required />

// //         <label htmlFor="checkout">Check-out Date</label>
// //         <input type="date" id="checkout" name="checkout" required />

// //         <label htmlFor="guests">Number of Guests</label>
// //         <input type="number" id="guests" name="guests" min="1" max="20" required />

// //         <label htmlFor="roomtype">Room Type</label>
// //         <select id="roomtype" name="roomtype" required>
// //           <option value="">Select Room Type</option>
// //           <option value="single">Single Room</option>
// //           <option value="double">Double Room</option>
// //           <option value="suite">Suite</option>
// //           <option value="family">Family Room</option>
// //         </select>

// //         <label htmlFor="requests">Special Requests</label>
// //         <textarea
// //           id="requests"
// //           name="requests"
// //           rows="4"
// //           placeholder="Any special requests..."
// //         ></textarea>

// //         <button type="submit" className="book-btn">Book Now</button>
// //       </form>
// //     </section> 
// //       </>
// //   )
// // }

// // export default Bookingform

// import React, { useState } from 'react';
// import Swal from 'sweetalert2';
// import './App.css';
// import { Link } from 'react-router-dom';


// const Bookingform = () => {
//   const [formData, setFormData] = useState({
//     fullname: "",
//     email: "",
//     phone: "",
//     checkin: "",
//     checkout: "",
//     guests: 1,
//     roomtype: "",
//     requests: ""
//   });

//   const handleChange = (e) => {
//     setFormData({...formData, [e.target.name]: e.target.value});
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if(formData.checkin > formData.checkout){
//       Swal.fire({
//         icon: 'error',
//         title: 'Oops...',
//         text: 'Check-out date should be after check-in date!'
//       });
//       return;
//     }

//     Swal.fire({
//       icon: 'success',
//       title: 'Booking Confirmed!',
//       html: `
//         <p><strong>Name:</strong> ${formData.fullname}</p>
//         <p><strong>Email:</strong> ${formData.email}</p>
//         <p><strong>Hotel Room:</strong> ${formData.roomtype}</p>
//         <p><strong>Guests:</strong> ${formData.guests}</p>
//       `
//     });

//     console.log(formData);
//   };

//   return (
//     <section className="hotel-form-section">
//       <h1 className="form-title">Hotel Booking Form</h1>
//       <form className="hotel-form" onSubmit={handleSubmit}>
//         <label htmlFor="fullname">Full Name</label>
//         <input type="text" id="fullname" name="fullname" placeholder="Enter your full name" value={formData.fullname} onChange={handleChange} required />

//         <label htmlFor="email">Email</label>
//         <input type="email" id="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />

//         <label htmlFor="phone">Phone Number</label>
//         <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" pattern="[0-9]{10}" min={1} maxLength={10} value={formData.phone} onChange={handleChange} required />

//         <label htmlFor="checkin">Check-in Date</label>
//         <input type="date" id="checkin" name="checkin" value={formData.checkin} onChange={handleChange} required />

//         <label htmlFor="checkout">Check-out Date</label>
//         <input type="date" id="checkout" name="checkout" value={formData.checkout} onChange={handleChange} required />

//         <label htmlFor="guests">Number of Guests</label>
//         <input type="number" id="guests" name="guests" min="1" max="20" value={formData.guests} onChange={handleChange} required />

//         <label htmlFor="roomtype">Room Type</label>
//         <select id="roomtype" name="roomtype" value={formData.roomtype} onChange={handleChange} required>
//           <option value="">Select Room Type</option>
//           <option value="single">Single Room</option>
//           <option value="double">Double Room</option>
//           <option value="suite">Suite</option>
//           <option value="family">Family Room</option>
//         </select>

//         <label htmlFor="requests">Special Requests</label>
//         <textarea id="requests" name="requests" rows="4" placeholder="Any special requests..." value={formData.requests} onChange={handleChange}></textarea>

//         <Link to='/Mybookinginfo'><button type="submit" className="book-btn">Book Now</button></Link> 
//       </form>
//     </section>
//   )
// }

// export default Bookingform;


import React, { useState } from 'react';
import Swal from 'sweetalert2';
import './App.css';
import { useNavigate } from 'react-router-dom';

import axios from "axios";

const Bookingform = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    checkin: "",
    checkout: "",
    guests: 1,
    roomtype: "",
    requests: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(formData.checkin > formData.checkout){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Check-out date should be after check-in date!'
      });
      return;
    }
    // axios.post('http://localhost:3000/Hotel',formData)
    // .then(()=>{
    // Swal.fire({
    //   icon: 'success',
    //   title: 'Booking Confirmed!',
    //   text: 'Redirecting to your booking details...'
    // }).then(() => {
    //   // Navigate to Mybookinginfo with form data
    //   navigate("/Mybookinginfo", { state: formData });
    // });
    // })

    // axios.post('http://localhost:3000/Hotel', formData)
    axios.post('http://127.0.0.1:8000/api/bookings/', formData)
  .then(() => {
    localStorage.setItem("bookingData", JSON.stringify(formData));
    Swal.fire({
      icon: 'success',
      title: 'Booking Confirmed!',
      text: 'Redirecting to your booking details...'
    }).then(() => {
      navigate("/Mybookinginfo", { state: formData });
    });
  })
  };
  

  return (
    <section className="hotel-form-section">
      <h1 className="form-title">Hotel Booking Form</h1>
      <form className="hotel-form" onSubmit={handleSubmit}>
        <label htmlFor="fullname">Full Name</label>
        <input type="text" id="fullname" name="fullname" placeholder="Enter your full name" value={formData.fullname} onChange={handleChange} required />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />

        <label htmlFor="phone">Phone Number</label>
        <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" pattern="[0-9]{10}" maxLength={10} value={formData.phone} onChange={handleChange} required />

        <label htmlFor="checkin">Check-in Date</label>
        <input type="date" id="checkin" name="checkin" value={formData.checkin} onChange={handleChange} required />

        <label htmlFor="checkout">Check-out Date</label>
        <input type="date" id="checkout" name="checkout" value={formData.checkout} onChange={handleChange} required />

        <label htmlFor="guests">Number of Guests</label>
        <input type="number" id="guests" name="guests" min="1" max="20" value={formData.guests} onChange={handleChange} required />

        <label htmlFor="roomtype">Room Type</label>
        <select id="roomtype" name="roomtype" value={formData.roomtype} onChange={handleChange} required>
          <option value="">Select Room Type</option>
          <option value="single">Single Room</option>
          <option value="double">Double Room</option>
          <option value="suite">Suite</option>
          <option value="family">Family Room</option>
        </select>

        <label htmlFor="requests">Special Requests</label>
        <textarea id="requests" name="requests" rows="4" placeholder="Any special requests..." value={formData.requests} onChange={handleChange}></textarea>

        <button type="submit" className="book-btn">Book Now</button>
      </form>
    </section>
  )
}

export default Bookingform;
