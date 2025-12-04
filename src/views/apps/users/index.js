import { useEffect, useState } from 'react'
import Table from './Table' // your user table component

import '@styles/react/apps/app-users.scss'

const UsersList = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  // Count total, active and inactive users
  const totalUsers = users.length
  const activeUsers = users.filter(u => u.status === true).length
  const inactiveUsers = totalUsers - activeUsers

  // 👉 You can fetch users from API here with useEffect
  // useEffect(() => {
  //   setLoading(true)
  //   fetch('/api/users')
  //     .then(res => res.json())
  //     .then(data => {
  //       setUsers(data)
  //       setLoading(false)
  //     })
  // }, [])

  return (
    <div className='app-user-list'>
      {/* Here you could also add user stats cards if needed:
        <StatsHorizontal ... /> */}
      
      <Table users={users} loading={loading} />
    </div>
  )
}

export default UsersList
