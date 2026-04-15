import React, { useEffect } from 'react'
import './App.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

const Hotelcard = () => {

   useEffect(() => {
      AOS.init({
        duration: 1000, // animation speed
        once: false,    // ✅ har scroll par chalega
        mirror: true,   // ✅ reverse scroll par bhi chalega
      })
    }, [])

  return (
    <>
   <h1 class="hotelcardcontent" data-aos="fade-down">Featured Destinations</h1>
  <p class="hotelcardsubcontent" data-aos="fade-down">
    Explore the most popular hotels and find your perfect stay across India’s top travel destinations. 
    Enjoy luxury, comfort, and affordable prices with trusted ratings.
  </p>
    <div class="hotel-container">
    <div class="hotel-card" data-aos="fade-up">
    <img src="hotel1.jpg" alt="Hotel1" />
      <h3>Grand Sapphire</h3>
      <p>Mumbai</p>
      <p class="stars">★★★★☆</p>
      <p class="price">₹3,499 / night</p>
      <button>Book Now</button>
    </div>

    <div class="hotel-card" data-aos="fade-up">
        <img src="hotel2.jpg" alt="" />
    
      <h3>Blue Horizon</h3>
      <p>Pondicherry</p>
      <p class="stars">★★★★★</p>
      <p class="price">₹5,200 / night</p>
      <button>Book Now</button>
    </div>

    <div class="hotel-card" data-aos="fade-up">
        <img src="hotel3.jpg" alt="hotel3" />
      <h3>City Center Inn</h3>
      <p>Delhi</p>
      <p class="stars">★★★☆☆</p>
      <p class="price">₹2,199 / night</p>
      <button>Book Now</button>
    </div>

    <div class="hotel-card" data-aos="fade-up">
        <img src="hotel4.jpg" alt="hotel4" />
      <h3>Heritage Palace</h3>
      <p>Udaipur</p>
      <p class="stars">★★★★☆</p>
      <p class="price">₹4,050 / night</p>
      <button>Book Now</button>
    </div>
  </div>
      
    </>
  )
}

export default Hotelcard
