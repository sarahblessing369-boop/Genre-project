import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {

    // Declaring state variables
  const[email,setEmail] =useState("")
  const[password,setPassword] =useState("")

  // Status messages
  const[loading,setLoading] =useState("")
  const[success,setSuccess] = useState("")
  const[error,setError] = useState("")

  // Navigation
  const navigate =useNavigate()

  // Function to signin
  const handleSignin = async(e) =>{
    e.preventDefault()
    setLoading("Please wait...")
    try{
      // fetching user details for signin
      const formData =new FormData();
    formData.append("email",email)
    formData.append("password",password)

    // Adding base url
    const response = await axios.post("https://blessingfungo.alwaysdata.net/api/signin",formData)
    if (response.data.user){
      setSuccess(response.data.message)
      // Saving user in local storage
      localStorage.setItem("user",JSON.stringify(response.data.user))

      navigate("/")
      
    }
  }catch(error){
    setError(error)
  }
  }
  return (
    <div className='row justify-content-center'>
        <div className='col-md-6 card shadow m-2 p-4 imagehead'>
            <h1 className='heading text-light'>Sign In</h1>

        {/* Binding */}
        {email}<br/>
        {password}<br/>
        {success}<br/>
        {loading}<br/>

        <form onSubmit={handleSignin}>
          <input type="email" placeholder="Input email" className='form-control' onChange={(e=>setEmail(e.target.value))}/><br/>
          <input type="password" placeholder="Input password" className='form-control' onChange={(e=>setPassword(e.target.value))}/><br/>
          <input type="submit" value={loading? "login...":"Signin"} disabled={loading}className='btn btn-dark'/> <br /><br />
          <Link to="/signup " className='text-light'>Dont have an account? Singup</Link>
        </form>
        </div>
    </div>
  )
}

export default Signin