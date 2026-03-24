import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const AddGenre = () => {

    // Declaring state variables
  const[product_name,setProductName] = useState("")
  const[product_description,setProductDescription] = useState("")
  const[product_cost,setProductCost] = useState("")
  const[product_photo,setProductPhoto] =useState("")

  // Status massages
  const [loading,setLoading] = useState("")
  const[success,setSuccess] =useState("")
  const[error,setError] =useState("")

  // Function to add product database
  const handleSubmit= async (e)=>{
    e.preventDefault()
    setLoading("Please wait...")
    try{
      // Retrieving product details
      const formData= new FormData();
      formData.append("product_name",product_name)
      formData.append("product_description",product_description)
      formData.append("product_cost",product_cost)
      formData.append("product_photo",product_photo)

      // ADDING BASE URL
      const response = await axios.post("https://blessingfungo.alwaysdata.net/api/add_product", formData)
      setLoading("")
      setSuccess(response.data.success)
    } catch (error){
      setError(error.message)

    }
  }
  return (
    <div className='row justify-content-center'>
        <div className='col-md-6 card shadow m-2 p-4'>
            <h1>Add Genre</h1>

        {/* Binding variables */}
        {loading}<br/>
        {success}<br/>
        {error}<br/>

        <nav>
          <Link to="/" className='btn btn-dark'>All categories present</Link><br/>
        </nav>
            <form  onSubmit={handleSubmit} className='Product'>
                <input type='text'
           placeholder=' Enter Product name'
            className='form-control'
            onGhange ={(e)=>setProductName(e.target.value)} 
            required/><br/>
          <textarea
          placeholder=' Enter Product description'
           className='form-control'
           onChange={(e)=>setProductDescription(e.target.value)}
           required/><br/>
          <input type='number'
           placeholder='Product cost'
            className='form-control'
            onChange={(e)=>setProductCost(e.target.value)}
            required/><br/>
          <input type='file'  
          className='form-control'
          onChange={(e)=>setProductPhoto(e.target.files[0])}
          required/><br/>
          <input type='submit'
           value={loading? "login...":"Signin"} disabled={loading}
            className='btn btn-dark'/>
            </form>
        </div>
    </div>
    
  )
}

export default AddGenre