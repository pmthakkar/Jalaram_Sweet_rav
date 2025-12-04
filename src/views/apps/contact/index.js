// ** React Imports
import { useEffect, useState } from "react"
import DataTable from "react-data-table-component"
import { Card, CardBody, Spinner } from "reactstrap"
import { columns } from "./columns"
import axios from "axios"

const ContactsList = () => {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await axios.get("http://localhost:5546/api/admin/contact/")
        if (Array.isArray(res.data)) {
          setContacts(res.data)
        } else {
          console.error("Unexpected data structure:", res.data)
        }
      } catch (error) {
        console.error("Error fetching contacts:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchContacts()
  }, [])

  return (
    <Card className="app-contact-list">
      <CardBody>
        <h2 className="mb-2">All Contacts</h2>

        {loading ? (
          <div className="text-center py-5">
            <Spinner color="primary" />
            <p className="mt-1 mb-0">Loading contacts...</p>
          </div>
        ) : (
          <DataTable
            noHeader
            pagination
            data={contacts}
         columns={columns(setContacts)}

            highlightOnHover
            className="react-dataTable"
            paginationRowsPerPageOptions={[5, 10, 25, 50]}
          />
        )}
      </CardBody>
    </Card>
  )
}

export default ContactsList
