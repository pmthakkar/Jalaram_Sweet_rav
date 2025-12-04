// ** React Imports
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

// ** Components
import AddCard from './AddCard'
import AddActions from './AddActions'

// ** Reactstrap Imports
import { Spinner, Row, Col } from 'reactstrap'

// ** Styles
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/base/pages/app-invoice.scss'

const InvoiceAdd = () => {
  const { id } = useParams() // optional if you're editing an invoice
  const [invoice, setInvoice] = useState(null)
  const [loading, setLoading] = useState(true)

  // ** Sidebar States
  const [sendSidebarOpen, setSendSidebarOpen] = useState(false)
  const [addPaymentOpen, setAddPaymentOpen] = useState(false)

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        if (id) {
          const res = await fetch(`http://localhost:5546/api/invoice/${id}`)
          const data = await res.json()
          setInvoice(data.invoice)
        }
      } catch (err) {
        console.error('Failed to fetch invoice', err)
      } finally {
        setLoading(false)
      }
    }

    fetchInvoice()
  }, [id])

  if (loading) {
    return (
      <div className="text-center my-3">
        <Spinner color="primary" />
        <p>Loading Invoice...</p>
      </div>
    )
  }

  return (
    <div className="invoice-add-wrapper">
      <Row className="invoice-add">
        <Col xl="9" md="8" sm="12">
          <AddCard invoice={invoice} />
        </Col>
        <Col xl="3" md="4" sm="12">
          <AddActions
            id={invoice?._id}
            setSendSidebarOpen={setSendSidebarOpen}
            setAddPaymentOpen={setAddPaymentOpen}
          />
        </Col>
      </Row>
    </div>
  )
}

export default InvoiceAdd
