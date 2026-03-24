import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {

  // Declaring state variables
  const[username,setUsername] = useState("")
  const[email,setEmail] = useState("")
  const[phone,setPhone] = useState("")
  const[password,setPassword] = useState("")

  // Status messages
  const[loading,setLoading]= useState("")
  const[error,setError]= useState("")
  const[success,setSuccess]= useState("")

  // Function to submit
  const handleSubmit = async(e)=>{
    e.preventDefault()
    setLoading("Please wait...")
    try{
      // Fetching user details
      const formData =new FormData();
      formData.append("username",username)
      formData.append("email",email)
      formData.append("phone",phone)
      formData.append("password",password)

      // Adding base URL
      const response =await axios.post("https://blessingfungo.alwaysdata.net/api/signup",formData);

      setSuccess(response.data.success)
      setLoading("")
    } catch (error) {
      setError(error)

    }
  }

  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow m-2 p-4 imageheader'>   
        <h1 className='heading'>Signup</h1>
        {/* Binding variables */}
        {loading}<br/>
        {error}<br/>
        {success}<br/>
        

        {/* Signup form */}
        
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder='Enter username' className='form-control ' onChange={(e)=>setUsername(e.target.value)}/><br/>
          <input type="email" placeholder='Enter email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br/>
          <input type="tel" placeholder='Enter phone' className='form-control' onChange={(e)=>setPhone(e.target.value)}/><br/>
          <input type="password" placeholder='Enter Password' className='form-control' onChange={(e)=>setPassword(e.target.value)}/><br/>
          <input type="checkbox"/>I agree to the terms and policies
          <input type="submit" value={loading? "login...":"Signin"} disabled={loading} className='btn btn-primary w-75' /><br/>

          {/* Incase someone already has an account */}
          <Link to='/signin'>Already have an account? Signin</Link>
        </form>
        </div>
      </div>
  
  )
}

export default Signup