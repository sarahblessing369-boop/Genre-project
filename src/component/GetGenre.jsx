import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const GetProduct = () => {

  // Declaring state variables
  const[products,setGenre]= useState([]);
  const[loading,setLoading]= useState("");
  const[error,setError]= useState("")

  // image url
  const img_url="https://blessingfungo.alwaysdata.net/static/images/"

  // Navigation
  const navigate =useNavigate()

  // Function to get product from database
  const getGenre = async()=>{
    setLoading("Please wait we are retrieving the products...")
    try{
      const response= await axios.get("https://blessingfungo.alwaysdata.net/api/get_product_details")
      setGenre(response.data)
      setLoading("")
    }catch (error) {
      setError(error.message)
    }
  }

  // Preallocate resources using useEffect
  useEffect(()=>{
   getGenre()
  },[]);
  return (
    <div className='row '>
        <h3>Available Genre</h3>

        {loading}<br/>
        {error}<br/>
        


        {/* Product card design */}

        {products.map((genre)=>(
        <div className='col-md-3 justify-content-center mb-4'>
          <div className='card shadow card-margin'>
            {/* Product image */}
            <img className='mt-4 product_img' src={img_url+genre.product_photo} alt={genre.product_photo} />
            {/* Product details */}
            <div className='card-body'>
              <h5 className='mt-2'>{genre.product_name}</h5>
              <p className='text-muted'>{genre.product_description}</p>
              <b className='text-warning'>{genre.product_cost}</b><br/>
              <button className='btn btn-dark mt-2 w-10' onClick={()=>navigate("/makepayment",{state:{genre}})}>Purchase now</button>
            </div>
          </div>
        </div>
        ))}
      </div>
    
  )
}

export default GetProduct
