import React from 'react'
import './App.css'
import { Link, useNavigate } from 'react-router-dom';

const Hotelslist = () => {
  // isse bhi ham jab booknow par click karege to bookgform page par pahuch jayege  ya fir link ka use kar kar bhi kar sakte he 
  const navigate = useNavigate();
    const handlbook = () => {
    navigate("/bookingform"); // Book Now par click hote hi BookingForm dikh jayega
  };
  return (
    <div>
      
      <h1 class="heading">Featured Hotels</h1>
  <div class="hotel-container">
    
    
    <div class="hotel-card" data-aos="fade-up">
      
      <img src="hotel1.jpg" alt="" />
      <h2>Grand Palace Hotel</h2>
      <p class="location">New Delhi, India</p>
      <p class="rating">⭐⭐⭐⭐⭐ (4.8)</p>
      <p class="price">₹5,500 / night</p>
      <button class="btn1" onClick={handlbook}>Book Now</button>
    </div>

    <div class="hotel-card" data-aos="fade-up" data-aos-delay="100">
     <img src="hotel2.jpg" alt="" />
      <h2>Sea View Resort</h2>
      <p class="location">Goa, India</p>
      <p class="rating">⭐⭐⭐⭐ (4.5)</p>
      <p class="price">₹3,800 / night</p>
     <Link to="/bookingform"> <button class="btn1">Book Now</button>
      </Link>
    </div>


    <div class="hotel-card" data-aos="fade-up" data-aos-delay="200">
     <img src="hotel3.jpg" alt="" />
      <h2>Mountain Retreat</h2>
      <p class="location">Manali, India</p>
      <p class="rating">⭐⭐⭐⭐ (4.4)</p>
      <p class="price">₹2,900 / night</p>
      <button class="btn1" onClick={handlbook}>Book Now</button>
    </div>

<div class="hotel-card" data-aos="fade-up" data-aos-delay="200">
     <img src="hotel4.jpg" alt="" />
      <h2>Mountain Retreat</h2>
      <p class="location">Manali, India</p>
      <p class="rating">⭐⭐⭐⭐ (4.4)</p>
      <p class="price">₹2,900 / night</p>
      <button class="btn1" onClick={handlbook}>Book Now</button>
    </div>
    
    <div class="hotel-card" data-aos="fade-up" data-aos-delay="200">
     <img src="hotel5.jpg" alt="" />
      <h2>Mountain Retreat</h2>
      <p class="location">Manali, India</p>
      <p class="rating">⭐⭐⭐⭐ (4.4)</p>
      <p class="price">₹2,900 / night</p>
      <button class="btn1" onClick={handlbook}>Book Now</button>
    </div>
    <div class="hotel-card" data-aos="fade-up" data-aos-delay="200">
     <img src="hotel6.jpg" alt="" />
      <h2>Mountain Retreat</h2>
      <p class="location">Manali, India</p>
      <p class="rating">⭐⭐⭐⭐ (4.4)</p>
      <p class="price">₹2,900 / night</p>
      <button class="btn1" onClick={handlbook}>Book Now</button>
    </div>

    <div class="hotel-card" data-aos="fade-up" data-aos-delay="200">
     <img src="hotel7.jpg" alt="" />
      <h2>Mountain Retreat</h2>
      <p class="location">Manali, India</p>
      <p class="rating">⭐⭐⭐⭐ (4.4)</p>
      <p class="price">₹2,900 / night</p>
      <button class="btn1" onClick={handlbook}>Book Now</button>
    </div>

    <div class="hotel-card" data-aos="fade-up" data-aos-delay="200">
     <img src="hotel8.jpg" alt="" />
      <h2>Mountain Retreat</h2>
      <p class="location">Manali, India</p>
      <p class="rating">⭐⭐⭐⭐ (4.4)</p>
      <p class="price">₹2,900 / night</p>
      <button class="btn1" onClick={handlbook}>Book Now</button>
    </div>


    <div class="hotel-card" data-aos="fade-up" data-aos-delay="200">
     <img src="hotel9.jpg" alt="" />
      <h2>Mountain Retreat</h2>
      <p class="location">Manali, India</p>
      <p class="rating">⭐⭐⭐⭐ (4.4)</p>
      <p class="price">₹2,900 / night</p>
      <button class="btn1" onClick={handlbook}>Book Now</button>
    </div>

    <div class="hotel-card" data-aos="fade-up" data-aos-delay="200">
     <img src="hotel10.jpg" alt="" />
      <h2>Mountain Retreat</h2>
      <p class="location">Manali, India</p>
      <p class="rating">⭐⭐⭐⭐ (4.4)</p>
      <p class="price">₹2,900 / night</p>
      <button class="btn1" onClick={handlbook}>Book Now</button>
    </div>

     <div class="hotel-card" data-aos="fade-up" data-aos-delay="200">
     <img src="hotel11.jpg" alt="" />
      <h2>Mountain Retreat</h2>
      <p class="location">Manali, India</p>
      <p class="rating">⭐⭐⭐⭐ (4.4)</p>
      <p class="price">₹2,900 / night</p>
      <button class="btn1" onClick={handlbook}>Book Now</button>
     
    </div>


 <div class="hotel-card" data-aos="fade-up" data-aos-delay="200">
     <img src="hotel12.jpg" alt="" />
      <h2>Mountain Retreat</h2>
      <p class="location">Manali, India</p>
      <p class="rating">⭐⭐⭐⭐ (4.4)</p>
      <p class="price">₹2,900 / night</p>
      <button class="btn1" onClick={handlbook}>Book Now</button>
    </div>

    
  </div>
    </div>
  )
}

export default Hotelslist
