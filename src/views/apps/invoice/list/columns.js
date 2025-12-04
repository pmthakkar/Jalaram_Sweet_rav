// ** React Imports
import { Link } from 'react-router-dom'

// ** Custom Components
import Avatar from '@components/avatar'

// ** Reactstrap Imports
import {
  Badge,
  UncontrolledTooltip,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from 'reactstrap'

// ** Third Party Icons
import { Eye, Edit, Trash, MoreVertical, CheckCircle, Clock, XCircle } from 'react-feather'

// ** Order Status Mapping
const statusColors = {
  Processing: 'light-warning',
  Delivered: 'light-success',
  Cancelled: 'light-danger',
  Pending: 'light-info'
}

export const columns = [
  {
    name: 'Order ID',
    minWidth: '150px',
    sortable: true,
    sortField: 'orderId',
    cell: row => (
      <Link to={`/apps/orders/preview/${row._id}`} className="fw-bold text-primary">
        #{row.orderId}
      </Link>
    )
  },
  {
    name: 'Customer',
    minWidth: '220px',
    sortable: true,
    sortField: 'userId.firstName',
    cell: row => {
      const user = row.userId
      return (
        <div className="d-flex align-items-center">
          <Avatar color="light-primary" content={user?.firstName?.[0] || 'U'} initials />
          <div className="ms-50">
            <h6 className="mb-0">{user ? `${user.firstName || ''} ${user.lastName || ''}` : 'Unknown User'}</h6>
            <small className="text-muted">{user?.email || '-'}</small>
          </div>
        </div>
      )
    }
  },
  {
    name: 'Total',
    minWidth: '120px',
    sortable: true,
    sortField: 'totalAmount',
    cell: row => <>₹{row.totalAmount}</>
  },
  {
    name: 'Status',
    minWidth: '150px',
    sortable: true,
    sortField: 'status',
    cell: row => {
      const color = statusColors[row.status] || 'light-secondary'
      const Icon =
        row.status === 'Delivered'
          ? CheckCircle
          : row.status === 'Cancelled'
          ? XCircle
          : Clock
      return (
        <Badge color={color} pill className="d-flex align-items-center">
          <Icon size={14} className="me-50" />
          {row.status}
        </Badge>
      )
    }
  },
  {
    name: 'Order Date',
    minWidth: '180px',
    sortable: true,
    sortField: 'orderDate',
    cell: row => new Date(row.orderDate).toLocaleString()
  },
  {
    name: 'Last Update',
    minWidth: '180px',
    sortable: true,
    sortField: 'updatedAt',
    cell: row => (row.updatedAt ? new Date(row.updatedAt).toLocaleString() : '-')
  },
  {
    name: 'Actions',
    minWidth: '110px',
    cell: row => (
      <div className="column-action d-flex align-items-center">
       <Link to={`/apps/order/preview/${row._id}`} id={`view-${row._id}`}>
  <Eye size={17} className="me-50" />
</Link>

        <UncontrolledTooltip placement="top" target={`view-${row._id}`}>
          View Details
        </UncontrolledTooltip>

        <UncontrolledDropdown>
          <DropdownToggle tag="span">
            <MoreVertical size={17} className="cursor-pointer" />
          </DropdownToggle>
          <DropdownMenu end>
            <DropdownItem tag={Link} to={`/apps/orders/edit/${row._id}`} className="w-100">
              <Edit size={14} className="me-50" />
              <span className="align-middle">Edit</span>
            </DropdownItem>
            <DropdownItem
              tag="a"
              href="/"
              className="w-100"
              onClick={e => {
                e.preventDefault()
                alert(`Delete order ${row.orderId}`)
              }}
            >
              <Trash size={14} className="me-50" />
              <span className="align-middle">Delete</span>
            </DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>
      </div>
    )
  }
]
