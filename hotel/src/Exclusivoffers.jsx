import React, { useEffect } from 'react'
import './App.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

const Exclusivoffers = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation speed
      once: false,    // ✅ har scroll par chalega
      mirror: true,   // ✅ reverse scroll par bhi chalega
    })
  }, [])

  return (
    <>
      <div class="container">
        <h1 class="heading" data-aos="fade-down">Exclusive Hotel Offers</h1>
        <p class="subheading" data-aos="fade-up">
          Special deals for your perfect stay. Book now and save more!
        </p>

        <div class="offers">
          <div class="card" data-aos="zoom-in">
            <img src="offer1.jpg" alt="" />
            <h2>Deluxe Room - 20% OFF</h2>
            <p>Enjoy a luxurious city view with complimentary breakfast and free Wi-Fi.</p>
            <button>Book Now</button>
          </div>

          <div class="card" data-aos="zoom-in" data-aos-delay="200">
            <img src="offer2.jpg" alt="" />
            <h2>Luxury Suite - Free Dinner</h2>
            <p>Couple friendly package with candlelight dinner and private balcony.</p>
            <button>Book Now</button>
          </div>

          <div class="card" data-aos="zoom-in" data-aos-delay="400">
            <img src="offer3.jpg" alt="" />
            <h2>Family Package - Kids Stay Free</h2>
            <p>Spacious family rooms with complimentary meals for children under 12.</p>
            <button>Book Now</button>
          </div>

          <div class="card" data-aos="zoom-in" data-aos-delay="600">
            <img src="offer4.jpg" alt="" />
            <h2>Business Stay - Special Deal</h2>
            <p>Perfect for business travellers with meeting room access and express laundry.</p>
            <button>Book Now</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Exclusivoffers
