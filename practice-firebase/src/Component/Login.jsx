import { signInWithEmailAndPassword } from 'firebase/auth'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from '../../FirebaseConfig'

export default function Login() {
    const [formdata , setFormData] = useState({})

    const handleChange = (e) => {
        setFormData({
            ...formdata,
            [e.target.name]:e.target.value
        })
    }

    const navigate = useNavigate()

    const handleLogin = async () => {
        await signInWithEmailAndPassword(auth,formdata.email, formdata.password).then((res)=> {
            navigate("/dashboard")
        })
    }
  return (
    <div>
      <h1>Login Page</h1>
      <input type="text" placeholder='Enter your Email' name='email' onChange={handleChange} />
      <input type="password" placeholder='Enter your Password' name='password' onChange={handleChange} />
      <br /><br /><br />
      <button onClick={handleLogin}>AddData</button>
      <br /><br /><br />
      <Link to={"/register"}>Register ?</Link>
    </div>
  )
}
