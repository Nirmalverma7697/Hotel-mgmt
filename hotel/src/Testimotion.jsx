import React from 'react'
import './App.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

const Testimotion = () => {
   

  return (
    <>
         <section class="testimonial-section">
    <h1 class="heading" data-aos="fade-down">What Our Guests Say</h1>
    <p class="subheading" data-aos="fade-up">Real experiences from our happy customers</p>

    <div class="testimonials">
      
      <div class="testimonial-card" data-aos="fade-up">
        <img src="guest1.jpg" alt="" />
        <h3>Rohit Sharma</h3>
        <p class="location">Mumbai</p>
        <div class="stars">⭐⭐⭐⭐⭐</div>
        <p class="review">"I booked a deluxe room for my anniversary. The staff decorated beautifully and the complimentary dinner was amazing!"</p>
      </div>

      
      <div class="testimonial-card" data-aos="fade-up">
        <img src="guest2.jpg" alt="" />
        <h3>Monu Tyagi</h3>
        <p class="location">Bangalore</p>
        <div class="stars">⭐⭐⭐⭐</div>
        <p class="review">"Great location, near metro station. Spacious rooms and delicious breakfast. Will definitely come back."</p>
      </div>

    
      <div class="testimonial-card" data-aos="fade-up">
       <img src="guest3.jpg" alt="" />
        <h3>Aman Tyagi</h3>
        <p class="location">Pune</p>
        <div class="stars">⭐⭐⭐⭐⭐</div>
        <p class="review">"Rooms were very clean, staff was polite and helpful. Highly recommend this hotel for family trips."</p>
      </div>
    </div>
  </section>
      
    </>
  )
}

export default Testimotion
