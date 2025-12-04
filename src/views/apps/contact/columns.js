// ** Reactstrap Imports
import { Badge, Button, UncontrolledTooltip } from "reactstrap"
import { Eye, Mail, XCircle } from "react-feather"
import { Link } from "react-router-dom"

// ** Handle Actions
const handleReply = (row, setContacts) => {
  window.location.href = `mailto:${row.email}?subject=Reply to your message&body=Hello ${row.name},%0D%0A`
  setContacts(prev =>
    prev.map(item =>
      item._id === row._id ? { ...item, status: "Replied" } : item
    )
  )
}

const handleReject = (row, setContacts) => {
  setContacts(prev =>
    prev.map(item =>
      item._id === row._id ? { ...item, status: "Rejected" } : item
    )
  )
}

// ** Column definitions
export const columns = (setContacts) => [
  {
    name: "#",
    width: "60px",
    cell: (row, index) => index + 1,
  },
  {
    name: "Name",
    minWidth: "120px",
    selector: row => row.name,
    sortable: true,
  },
  {
    name: "Email",
    minWidth: "180px",
    selector: row => row.email,
    sortable: true,
  },
  {
    name: "Message",
    minWidth: "150px",
    selector: row => row.message,
    wrap: true,
  },
  {
    name: "Status",
    width: "100px",
    selector: row => row.status || "Pending",
    sortable: true,
    cell: row => {
      const color =
        row.status === "Replied"
          ? "light-success"
          : row.status === "Rejected"
          ? "light-danger"
          : "light-warning"
      return (
        <Badge color={color} pill className="px-1 py-50 text-capitalize">
          {row.status || "Pending"}
        </Badge>
      )
    },
  },
  {
    name: "Actions",
    width: "120px",
    cell: row => (
      <div className="d-flex align-items-center gap-1">
        {/* View */}
        <Link to={`/apps/contacts/view/${row._id}`} id={`view-${row._id}`}>
          <Button color="flat-secondary" size="sm" className="p-0">
            <Eye size={15} />
          </Button>
        </Link>
        <UncontrolledTooltip placement="top" target={`view-${row._id}`}>
          View
        </UncontrolledTooltip>

        {/* Reply */}
        <Button
          id={`reply-${row._id}`}
          color="flat-success"
          size="sm"
          className="p-0"
          onClick={() => handleReply(row, setContacts)}
        >
          <Mail size={15} />
        </Button>
        <UncontrolledTooltip placement="top" target={`reply-${row._id}`}>
          Reply
        </UncontrolledTooltip>

        {/* Reject */}
        <Button
          id={`reject-${row._id}`}
          color="flat-danger"
          size="sm"
          className="p-0"
          onClick={() => handleReject(row, setContacts)}
        >
          <XCircle size={15} />
        </Button>
        <UncontrolledTooltip placement="top" target={`reject-${row._id}`}>
          Reject
        </UncontrolledTooltip>
      </div>
    ),
  },
]
