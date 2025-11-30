import React from 'react'
import AdminPanel from '../Components/AdminComponents/AdminPanel';
const Admin = ({setIsAdmin}) => {
  return (
    <div>
      <AdminPanel setIsAdmin={setIsAdmin} />
      
    </div>
  )
}

export default Admin
