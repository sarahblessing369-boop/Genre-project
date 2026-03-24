import React, { useEffect, useState } from 'react'
import Image from'../logo.svg'
import { useLocation } from 'react-router-dom';
import axios from 'axios';
const MpesaPayment = () => {

  // Declaring state variables
  const{genre} = useLocation().state || {};
  const[phone,setPhone] =useState("")

  // Status
  const[loadind,setLoading] =useState("")
  const[success,setSuccess] =useState("")
  const[error,setError] =useState("")

  // image url
  const img_url="https://aronfungo.alwaysdata.net/static/images/"


  // Function to make payment
  const handleSubmit = async(e)=>{
    e.preventDefault()
      setLoading("Please wait as we process transaction...")
      try{
        // Retrieving user
        const formData =new FormData();
        formData.append("phone",phone)
        formData.append("amount",genre.product_cost)

        // Adding base url
        const response = await axios.post("https://modcom2026.alwaysdata.net/api/mpesa_payment",formData)
        setSuccess(response.data.message)
        setLoading("")

      } catch(error){
        setError(error.message)
        
      }

  }

  
  return (
    <div className='row justify-content-center mt-2'>
      <h3>LIPA NA MPESA</h3>
      {phone}<br/>
      {success}<br/>
      {error}<br/>  

      {/* MPESA PAYMENT BODY */}
      <div className=' col-md-6 card shadow m-2 p-4' >
        <img src={img_url + genre.product_photo} alt={genre.product_photo}/>
        <div>
          <h5>Product name: {genre.product_name}</h5>
          <p>Product cost:{genre.product_cost}</p>
          <form onSubmit={handleSubmit}>
            <input type="tel"
            placeholder='Enter phone number'
            className='form-control'
            onChange={(e)=> setPhone(e.target.value)}/><br/>
            <button className='btn btn-dark m-2'>Make payment</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default MpesaPayment