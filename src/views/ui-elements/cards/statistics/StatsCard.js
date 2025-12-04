// ** React Imports
import { useEffect, useState } from 'react'
import axios from 'axios'

// ** Third Party Components
import classnames from 'classnames'
import { TrendingUp, User, Box, CreditCard } from 'react-feather'


// ** Custom Components
import Avatar from '@components/avatar'

// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, CardText, Row, Col } from 'reactstrap'

const StatsCard = ({ cols }) => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
    totalRevenue: 0
  })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('http://localhost:5546/api/order/stats')
        setStats(res.data)
      } catch (error) {
        console.error('Error fetching stats:', error)
      }
    }

    fetchStats()
  }, [])

  const data = [
    {
      title: stats.totalOrders,
      subtitle: 'Orders',
      color: 'light-primary',
      icon: <TrendingUp size={24} />
    },
    {
      title: stats.totalCustomers,
      subtitle: 'Customers',
      color: 'light-info',
      icon: <User size={24} />
    },
    {
      title: stats.totalProducts,
      subtitle: 'Products',
      color: 'light-danger',
      icon: <Box size={24} />
    },
    {
    title: `₹${stats.totalRevenue.toLocaleString('en-IN')}`,
    subtitle: 'Revenue',
    color: 'light-success',
    icon: <CreditCard size={24} /> // or <DollarSign /> if you prefer
  }
  ]

  const renderData = () => {
    return data.map((item, index) => {
      const colMargin = Object.keys(cols)
      const margin = index === 2 ? 'sm' : colMargin[0]
      return (
        <Col
          key={index}
          {...cols}
          className={classnames({
            [`mb-2 mb-${margin}-0`]: index !== data.length - 1
          })}
        >
          <div className='d-flex align-items-center'>
            <Avatar color={item.color} icon={item.icon} className='me-2' />
            <div className='my-auto'>
              <h4 className='fw-bolder mb-0'>{item.title}</h4>
              <CardText className='font-small-3 mb-0'>{item.subtitle}</CardText>
            </div>
          </div>
        </Col>
      )
    })
  }

  return (
    <Card className='card-statistics'>
      <CardHeader>
        <CardTitle tag='h4'>Statistics</CardTitle>
        <CardText className='card-text font-small-2 me-25 mb-0'>Updated just now</CardText>
      </CardHeader>
      <CardBody className='statistics-body'>
        <Row>{renderData()}</Row>
      </CardBody>
    </Card>
  )
}

export default StatsCard
