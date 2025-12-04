// ** React Imports
import { Fragment, useContext } from 'react'

// ** Reactstrap Imports
import { Row, Col } from 'reactstrap'

// ** Utils
import { kFormatter } from '@utils'

// ** Context
import { ThemeColors } from '@src/utility/context/ThemeColors'

// ** Custom Components
import StatsCard from './StatsCard'

import SiteTraffic from './SiteTraffic'
import ActiveUsers from './ActiveUsers'

import OrdersReceived from './OrdersReceived'
import OrdersBarChart from './OrdersBarChart'
import ProfitLineChart from './ProfitLineChart'

import Breadcrumbs from '@components/breadcrumbs'

import StatsVertical from '@components/widgets/stats/StatsVertical'
import StatsHorizontal from '@components/widgets/stats/StatsHorizontal'

// ** Icons Imports
import {
  Eye,
  Cpu,
  Heart,
  Award,
  Truck,
  Server,
  Activity,
  ShoppingBag,
  AlertOctagon,
  MessageSquare
} from 'react-feather'

const StatisticsCards = () => {
  // ** Context
  const context = useContext(ThemeColors)

  return (
    <Fragment>
      <Breadcrumbs title='Statistics Cards' data={[{ title: 'Cards' }, { title: 'Statistics Cards' }]} />

      <Row>
        {/* Orders Bar Chart */}
        <Col lg='2' xs='6'>
          <OrdersBarChart warning={context.colors.warning.main} />
        </Col>
        {/* Orders Bar Chart */}

        {/* Profit Line Chart */}
        <Col lg='2' xs='6'>
          <ProfitLineChart info={context.colors.info.main} />
        </Col>
        {/* Profit Line Chart */}

        {/* Stats Card */}
        <Col lg='8' sm='12'>
          <StatsCard cols={{ md: '3', sm: '6', xs: '12' }} />
        </Col>
        {/* Stats Card */}
      </Row>

      <Row>
        {/* Stats With Icons */}
        <Col xl='2' md='4' sm='6'>
          <StatsVertical icon={<Eye size={21} />} color='info' stats='36.9k' statTitle='Views' />
        </Col>
        
        <Col xl='2' md='4' sm='6'>
          <StatsVertical icon={<ShoppingBag size={21} />} color='danger' stats='97.8k' statTitle='Orders' />
        </Col>
        
        <Col xl='2' md='4' sm='6'>
          <StatsVertical icon={<Award size={21} />} color='success' stats='689' statTitle='Reviews' />
        </Col>
        <Col xl='2' md='4' sm='6'>
          <StatsVertical icon={<Truck size={21} />} color='danger' stats='2.1k' statTitle='Returns' />
        </Col>
        {/* Stats With Icons */}
      </Row>

      
      <Row>
        {/* Stats Area Charts */}
       
       
      
        <Col lg='3' sm='6'>
          <OrdersReceived kFormatter={kFormatter} warning={context.colors.warning.main} />
        </Col>
        {/* Stats Area Charts */}
         <Col lg='4' sm='6'>
          <SiteTraffic />
        </Col>
        <Col lg='4' sm='6'>
          <ActiveUsers success={context.colors.success.main} />
        </Col>
      </Row>

     
    </Fragment>
  )
}

export default StatisticsCards
