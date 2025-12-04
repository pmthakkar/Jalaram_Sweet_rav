

// ** Reactstrap Imports
import { Row, Col,  } from 'reactstrap'

// ** Demo Components
import InvoiceList from '@src/views/apps/invoice/list'


// ** Avatar Imports


// ** Styles
import '@styles/react/libs/charts/apex-charts.scss'

const AnalyticsDashboard = () => {
 


  return (
    <div id='dashboard-analytics'>
      
      
      <Row className='match-height'>
        <Col xs='12'>
          <InvoiceList />
        </Col>
      </Row>
    </div>
  )
}

export default AnalyticsDashboard
