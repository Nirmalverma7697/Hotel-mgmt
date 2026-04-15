import React, { useEffect, useState } from 'react'
import axios from "axios"
import Swal from "sweetalert2"; 
import { RiEdit2Fill } from "react-icons/ri";
import { MdDelete } from "react-icons/md";

import './App.css'
const Admindashboard = () => {
    const[showdata,setshowdata]=useState([])
    const[editdata,seteditdata]=useState([])
    const[shw,setshw]=useState(false)
   
    useEffect(e=>{
        // axios.get('http://localhost:3000/Hotel')
        axios.get('http://127.0.0.1:8000/api/bookings/')
        .then(res=>{
            setshowdata(res.data.reverse())
        })

    })

    function del(id){
        // axios.delete(`http://localhost:3000/Hotel/${id}`)
        axios.delete(`http://127.0.0.1:8000/api/bookings/${id}/`)
        .then(alert("data delete!!!!!"))
    }

function finalinsert(e){
        const{name,value}=e.target
        seteditdata({...editdata,[name]:value})

    }
    function finalsubmit(){
        // axios.put(`http://localhost:3000/Hotel/${editdata.id}`,editdata)
        axios.put(`http://127.0.0.1:8000/api/bookings/${editdata.id}/`,editdata)
        .then(() => {
      Swal.fire("Updated!", "Data edit ho gaya.", "success");
      
    })
    setshw(false); // form band karo
    }


  return (
    <> 

<div class="adtable-wrapper">
  <table class="adtable">
    <thead class="adthead">
      <tr>
        <th>ID</th>
        <th>Full Name</th>
        <th>Email</th>
        <th>Phone Number</th>
        <th>Check-in Date</th>
        <th>Check-out Date</th>
        <th>Number of Guests</th>
        <th>Room Type</th>
        <th>Special Requests</th>
        <th>Edit</th>
        <th>Delete</th>
      </tr>
    </thead>
    {
        showdata.map((e)=>{
            return(<>
    <tbody class="adtbody">
      <tr>
        <td data-label="ID">{e.id}</td>
        <td data-label="Full Name">{e.fullname}</td>
        <td data-label="Email">{e.email}</td>
        <td data-label="Phone Number">{e.phone}</td>
        <td data-label="Check-in Date">{e. checkin}</td>
        <td data-label="Check-out Date">{e.checkout}</td>
        <td data-label="Number of Guests">{e.guests}</td>
        <td data-label="Room Type">{e.roomtype}</td>
        <td data-label="Special Requests">{e.requests}</td>
        <td data-label="Special Requests"><button onClick={()=>(setshw(true),seteditdata(e))}><RiEdit2Fill /></button></td>
        <td data-label="Deletebutton"><button onClick={()=>del(e.id)}><MdDelete /></button></td>
      </tr>
    </tbody>
    </>)
    })
      }
  </table>
</div>


{/* edit form */}

{(
    
    shw &&
<section className="hotel-form-section">
      <h1 className="form-title">Hotel Booking Edit Form</h1>
      <form className="hotel-form" onSubmit={finalsubmit}>
        <label htmlFor="fullname">Full Name</label>
        <input type="text" id="fullname" name="fullname" placeholder="Enter your full name" value={editdata.fullname} onChange={finalinsert} required />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" placeholder="Enter your email" value={editdata.email} onChange={finalinsert} required />

        <label htmlFor="phone">Phone Number</label>
        <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" pattern="[0-9]{10}" maxLength={10} value={editdata.phone} onChange={finalinsert} required />

        <label htmlFor="checkin">Check-in Date</label>
        <input type="date" id="checkin" name="checkin" value={editdata.checkin} onChange={finalinsert} required />

        <label htmlFor="checkout">Check-out Date</label>
        <input type="date" id="checkout" name="checkout" value={editdata.checkout} onChange={finalinsert} required />

        <label htmlFor="guests">Number of Guests</label>
        <input type="number" id="guests" name="guests" min="1" max="20" value={editdata.guests} onChange={finalinsert} required />

        <label htmlFor="roomtype">Room Type</label>
        <select id="roomtype" name="roomtype" value={editdata.roomtype} onChange={finalinsert} required>
          <option value="">Select Room Type</option>
          <option value="single">Single Room</option>
          <option value="double">Double Room</option>
          <option value="suite">Suite</option>
          <option value="family">Family Room</option>
        </select>

        <label htmlFor="requests">Special Requests</label>
        <textarea id="requests" name="requests" rows="4" placeholder="Any special requests..." value={editdata.requests} onChange={finalinsert}></textarea>

        <button type="submit" className="book-btn">Save</button>
      </form>
    </section>
  
)}

    </>
  )
}

export default Admindashboard
