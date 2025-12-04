import { Link } from 'react-router-dom'
import { store } from '@store/store'
import { getUser, deleteUser } from './store'
import { FileText, Edit2, Trash2 } from 'react-feather'
import { Badge } from 'reactstrap'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const statusObj = {
  true: 'light-success',
  false: 'light-secondary'
}

export const columns = ({ onEdit, refreshData }) => [
  {
    name: 'Name',
    selector: row => `${row.firstName} ${row.lastName}`,
    sortable: true
  },
  {
    name: 'Email',
    selector: row => row.email,
    sortable: true
  },
  {
    name: 'Phone',
    selector: row => row.phone,
    sortable: true
  },
  {
    name: 'Gender',
    selector: row => row.gender,
    sortable: true
  },
  {
    name: 'Address',
    selector: row => `${row.street}, ${row.city} - ${row.pincode}`,
    sortable: false
  },
  {
    name: 'Actions',
    minWidth: '120px',
    cell: row => (
      <div className="d-flex align-items-center">
        {/* Details */}
        <Link
          to={`/apps/user/view/${row._id}`}
          onClick={() => store.dispatch(getUser(row._id))}
          className="me-1 text-primary"
          title="Details"
        >
          <FileText size={16} />
        </Link>

        {/* Edit */}
        <span
          className="me-1 text-warning cursor-pointer"
          title="Edit"
          onClick={e => {
            e.preventDefault()
            onEdit(row)
          }}
        >
          <Edit2 size={16} />
        </span>

        {/* Delete */}
        <span
          className="text-danger cursor-pointer"
          title="Delete"
          onClick={async e => {
            e.preventDefault()
            const result = await MySwal.fire({
              title: 'Are you sure?',
              text: `You won't be able to revert deleting "${row.firstName} ${row.lastName}"!`,
              icon: 'warning',
              showCancelButton: true,
              confirmButtonText: 'Yes, delete it!',
              cancelButtonText: 'Cancel',
              customClass: {
                confirmButton: 'btn btn-primary',
                cancelButton: 'btn btn-outline-danger ms-1'
              },
              buttonsStyling: false
            })

            if (result.isConfirmed) {
              await store.dispatch(deleteUser(row._id))
              await refreshData()

              MySwal.fire({
                icon: 'success',
                title: 'Deleted!',
                text: `"${row.firstName} ${row.lastName}" has been deleted.`,
                customClass: { confirmButton: 'btn btn-success' }
              })
            }
          }}
        >
          <Trash2 size={16} />
        </span>
      </div>
    )
  }
]
