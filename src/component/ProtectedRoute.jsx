import { useUser } from '@clerk/react'
import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function ProtectedRoute({children}) {
    const {user} = useUser()
    const navigate = useNavigate()

  return (
    <div>
        {user ? children : <Navigate to={'/'}/>}
    </div>
  )

}

export default ProtectedRoute