import React, { useState,useEffect } from 'react'
import UserForm from '../components/UserForm'
import Users from './Users'
import { getUsers } from '../services/userapi'


const UserDashboard = () => {
    const [users,setUsers]= useState([])
    const [selectedUser,setSelectedUser] = useState(null)

    const fetchUsers = async()=>{
        try {
            const data = await getUsers()
            setUsers(data.data)
        } catch (error) {
            console.log(error)
        }

    }
    useEffect(()=>{
        fetchUsers()
    },[])

  return (
    <div className='min-h-screen bg-gray-100 p-8'>
        <h1 className='text-2xl mb-5'>
            User Management Dashboard
        </h1>
        <div className='grid grid-cols-2 gap-8'>
            <UserForm 

            />

            <Users

            />

        </div>
    </div>
  )
}

export default UserDashboard