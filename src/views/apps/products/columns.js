import { Link } from 'react-router-dom'
import { store } from '@store/store'
import { getProduct, deleteProduct, getAllProducts, getProducts } from './store'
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
    name: 'Image',
    selector: row => row.image,
    cell: row => (
      <img
        className='me-1'
        src={`http://localhost:5546${row.image}`}
        alt={row.name}
        style={{ width: 42, height: 42, objectFit: 'cover', borderRadius: '4px' }}
      />
    )
  },
  {
    name: 'Name',
    selector: row => row.name
  },
  {
    name: 'Price',
    sortable: true,
    selector: row => row.price,
    cell: row => <span>₹{row.price}</span>
  },
  {
    name: 'Status',
    sortable: true,
    selector: row => row.isActive,
    cell: row => (
      <Badge className='text-capitalize' color={statusObj[row.isActive]}>
        {row.isActive ? 'Active' : 'Inactive'}
      </Badge>
    )
  },
  {
    name: 'Actions',
    minWidth: '120px',
    cell: row => (
      <div className='d-flex align-items-center'>
        {/* Details */}
        <Link
          to={`/apps/product/view/${row._id}`}
          onClick={() => store.dispatch(getProduct(row._id))}
          className='me-1 text-primary'
          title='Details'
        >
          <FileText size={16} />
        </Link>

        {/* Edit */}
        <span
          className='me-1 text-warning cursor-pointer'
          title='Edit'
          onClick={e => {
            e.preventDefault()
            onEdit(row)
          }}
        >
          <Edit2 size={16} />
        </span>

        {/* Delete */}
        <span
          className='text-danger cursor-pointer'
          title='Delete'
          onClick={async e => {
            e.preventDefault()
            const result = await MySwal.fire({
              title: 'Are you sure?',
              text: `You won't be able to revert deleting "${row.name}"!`,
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
              await store.dispatch(deleteProduct(row._id))
              await refreshData() // ✅ refetch after delete

              MySwal.fire({
                icon: 'success',
                title: 'Deleted!',
                text: `"${row.name}" has been deleted.`,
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
