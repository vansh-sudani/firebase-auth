import { onAuthStateChanged } from 'firebase/auth'
import React, { useEffect, useState } from 'react'
import { auth, db } from '../../FirebaseConfig'
import { addDoc, collection, doc, getDoc, getDocs } from 'firebase/firestore'

export default function Dashboard() {
    const [userId, setUserId] = useState(null)
    const [userData, setUserData] = useState(null)

    const [task, setTask] = useState({})
    const [priority, setPriority] = useState({})

    const [record, setRecord] = useState([])

    useEffect(() => {
        onAuthStateChanged(auth,(user)=>{
            setUserId(user.uid)
        })
    },[])

    useEffect(()=> {
        if(userId){
            fetchUser()
            fetchData()
        }
    },[userId])

    const fetchUser = async () => {
        await getDoc(doc(db,"Person",userId)).then((res)=>{
            setUserData(res.data())
        })
    }

    const fetchData = async () => {
        let allData = await getDocs(collection(db, "Todos"))
        console.log(allData)
        
        let newData = allData.docs.map((data)=>({
            docId : data.id,
            ...data.data()
        }))
       setRecord(newData)
    }

    const handleTask =async () => {
        // console.log(task)
        // console.log(priority)


        let obj = {userId,task, priority}

        // console.log(obj)

        await addDoc(collection(db,"Todos"),obj).then((res)=>{
            setRecord({...record,obj})
        })

    }
  return (
    <div>
      <h1>Dashboard</h1>
      <h2>{userData && userData.name}</h2>
      <input type="text" placeholder='Enter your Task' onChange={(e) => setTask(e.target.value)}/>
      <input type="text" placeholder='Enter your Priority' onChange={(e) => setPriority(e.target.value)}/>
      <button onClick={handleTask}>AddData</button>
      {
        record.map((e,i)=> {
         return <ul key={i}>
          <li>{e.task}</li>
          <li>{e.priority}</li>
         </ul>
        })
      }
    </div>
  )
}