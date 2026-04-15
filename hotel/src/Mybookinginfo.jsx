// import React from "react";
// import './App.css'
// import { useLocation } from "react-router-dom";

// const Mybookinginfo = () => {
//   const location = useLocation();
//   const data = location.state;  // yaha formData milega

//   if (!data) {
//     return <h2>No booking data available!</h2>;
//   }

//   return (
//     <section className="booking-info">
//       <h1>My Booking Details</h1>
//       <p><strong>Full Name:</strong> {data.fullname}</p>
//       <p><strong>Email:</strong> {data.email}</p>
//       <p><strong>Phone:</strong> {data.phone}</p>
//       <p><strong>Check-in:</strong> {data.checkin}</p>
//       <p><strong>Check-out:</strong> {data.checkout}</p>
//       <p><strong>Guests:</strong> {data.guests}</p>
//       <p><strong>Room Type:</strong> {data.roomtype}</p>
//       <p><strong>Special Requests:</strong> {data.requests}</p>
//     </section>
//   );
// };

// export default Mybookinginfo;


// import React from "react";
// import './App.css'
// import { useLocation } from "react-router-dom";
// import { motion } from "framer-motion";

// const Mybookinginfo = () => {
//   const location = useLocation();
//   const data = location.state;  // yaha formData milega

//   // if (!data) {
//   //   return <h2 style={{textAlign:"center", marginTop:"50px", color:"red"}}>No booking data available!</h2>;
//   // }


// if (!data) {
//   return (
//     <motion.h2
//       style={{
//         textAlign: "center",
//         marginTop: "100px",
//         fontSize: "2.5rem",
//         fontWeight: "700",
//         background: "linear-gradient(90deg, #ff512f, #dd2476)",
//         WebkitBackgroundClip: "text",
//         WebkitTextFillColor: "transparent",
//         textShadow: "2px 2px 10px rgba(0,0,0,0.25)",
//       }}
//       animate={{
//         y: [0, -20, 0],       // bounce effect
//           // bubble zoom
//       }}
//       transition={{
//         duration: 1.5,
//         repeat: Infinity,
//         ease: "easeInOut",
//       }}
//     >
//       No booking data available!
//     </motion.h2>
//   );
// }


//   return (
//     <section className="mybook-info">
//       <h1>My Booking Details</h1>
//       <p><strong>Full Name:</strong> {data.fullname}</p>
//       <p><strong>Email:</strong> {data.email}</p>
//       <p><strong>Phone:</strong> {data.phone}</p>
//       <p><strong>Check-in:</strong> {data.checkin}</p>
//       <p><strong>Check-out:</strong> {data.checkout}</p>
//       <p><strong>Guests:</strong> {data.guests}</p>
//       <p><strong>Room Type:</strong> {data.roomtype}</p>
//       <p><strong>Special Requests:</strong> {data.requests}</p>
//     </section>
//   );
// };

// export default Mybookinginfo;


import React from "react";
import "./App.css";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
const Mybookinginfo = () => {
  const location = useLocation();
  const data = location.state || JSON.parse(localStorage.getItem("bookingData")); 
  // ✅ fallback to localStorage

  if (!data) {
    return (
      <motion.h2
        style={{
          textAlign: "center",
          marginTop: "100px",
          fontSize: "2.5rem",
          fontWeight: "700",
          background: "linear-gradient(90deg, #ff512f, #dd2476)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textShadow: "2px 2px 10px rgba(0,0,0,0.25)",
        }}
        animate={{
          y: [0, -20, 0], // bounce effect
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        No booking data available!
      </motion.h2>
    );
  }
  const handleDelete = () => {
  Swal.fire({
    title: "Kya aap sure ho?",
    text: "Ye data permanently delete ho jayega!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Haan, delete karo!",
    cancelButtonText: "Cancel"
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.removeItem("bookingData"); // localStorage se hatao
      setData(null); // UI se hatao

      Swal.fire("Deleted!", "Aapka booking data delete ho gaya.", "success")
      .then(() => {
            navigate("/"); //  delete ke baad home page par redirect
          });
    }
    
        
  });
};

  return (
    <section className="mybook-info">
      <h1>My Booking Details</h1>
      <p><strong>Full Name:</strong> {data.fullname}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>Phone:</strong> {data.phone}</p>
      <p><strong>Check-in:</strong> {data.checkin}</p>
      <p><strong>Check-out:</strong> {data.checkout}</p>
      <p><strong>Guests:</strong> {data.guests}</p>
      <p><strong>Room Type:</strong> {data.roomtype}</p>
      <p><strong>Special Requests:</strong> {data.requests}</p>
      {/* <button onClick={()=>del(e.id)}>Cancel Booking</button> */}
      <button 
        onClick={handleDelete} 
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "600"
        }}
      >
       Cancel Booking
      </button>

      <a
  href={`data:text/plain,${encodeURIComponent(`
  Full Name: ${data.fullname}
  Email: ${data.email}
  Phone: ${data.phone}
  Check-in: ${data.checkin}
  Check-out: ${data.checkout}
  Guests: ${data.guests}
  Room Type: ${data.roomtype}
  Special Requests: ${data.requests}
  `)}`}
  download="bookingData.txt"
 className="downloadbtn">
  Download Booking
</a>

 
    </section>
  );
};

export default Mybookinginfo;
