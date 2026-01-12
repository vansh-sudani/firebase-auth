import { createUserWithEmailAndPassword } from 'firebase/auth'
import React, { useState } from 'react'
import { auth, db } from '../../FirebaseConfig'
import { Link, useNavigate } from 'react-router-dom'
import { doc, setDoc } from 'firebase/firestore'

export default function Register() {
    const  [formData,  setFormData] = useState({})

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name] : e.target.value
        })
    }

    const navigate = useNavigate()


   const  handleRegister = async () => {
    await createUserWithEmailAndPassword(auth,formData.email,formData.password).then((res) => {
        setDoc(doc(db,"Person",res.user.uid),formData)
        navigate("/login")
    })
   }
  return (
    <div>
      <h1>Register Page</h1>
      <input type="text" placeholder='Enter your Name' name='name' onChange={handleChange}/>
      <input type="text" placeholder='Enter your Email' name='email' onChange={handleChange}/>
      <input type="password" placeholder='Enter your Password' name='password' onChange={handleChange}/>
      <br /><br /><br />
      <button onClick={handleRegister}>AddData</button>
      <br /><br /><br />
      <Link to={"/login"}>Login ?</Link>
    </div>
  )
}
