// ** React Imports
import { Fragment, useState, useEffect } from 'react'

// ** Store & Actions
import { useDispatch, useSelector } from 'react-redux'
import { getAllUsers, getUsers } from './store'
import { useNavigate } from 'react-router-dom'

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import DataTable from 'react-data-table-component'
import { 
  ChevronDown, 
  Share, 
  Printer, 
  FileText, 
  File, 
  Grid, 
  Copy, 
  Plus, 
  Users, 
  CheckCircle, 
  UserX 
} from 'react-feather'

// ** Reactstrap Imports
import { Row, Col, Card, Input, Label, Button, CardTitle, CardHeader, DropdownMenu, DropdownItem, DropdownToggle, UncontrolledButtonDropdown, CardBody, Alert } from 'reactstrap'

// ** Custom Components
import StatsHorizontal from '@components/widgets/stats/StatsHorizontal'
import SidebarNewUsers from './Sidebar'
import EditUserModal from './EditUserModal'
import { columns as makeColumns } from './columns'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

// --- Custom Header Component ---
const CustomHeader = ({ searchTerm, rowsPerPage, handleFilter, handlePerPage }) => {
  return (
    <div className='invoice-list-table-header w-100 me-1 ms-50 mt-2 mb-75'>
      <Row>
        <Col xl='6' className='d-flex align-items-center p-0'>
          <div className='d-flex align-items-center w-100'>
            <label htmlFor='rows-per-page'>Show</label>
            <Input
              className='mx-50'
              type='select'
              id='rows-per-page'
              value={rowsPerPage}
              onChange={handlePerPage}
              style={{ width: '5rem' }}
            >
              <option value='10'>10</option>
              <option value='25'>25</option>
              <option value='50'>50</option>
            </Input>
            <label htmlFor='rows-per-page'>Entries</label>
          </div>
        </Col>
        <Col
          xl='6'
          className='d-flex align-items-sm-center justify-content-xl-end justify-content-start flex-xl-nowrap flex-wrap flex-sm-row flex-column pe-xl-1 p-0 mt-xl-0 mt-1'
        >
          <div className='d-flex align-items-center mb-sm-0 mb-1 me-1'>
            <label className='mb-0' htmlFor='search-user'>
              Search:
            </label>
            <Input
              id='search-user'
              className='ms-50 w-100'
              type='text'
              value={searchTerm}
              onChange={handleFilter} // pass native event
              placeholder='Search User...'
            />
          </div>
        </Col>
      </Row>
    </div>
  )
}

const UsersList = () => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.users)
  const navigate = useNavigate()

  // ** States
  const [sort, setSort] = useState('desc')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortColumn, setSortColumn] = useState('createdAt')
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  const [selectedUser, setSelectedUser] = useState(null)
  const [editModalOpen, setEditModalOpen] = useState(false)
  
  // Flag when sidebar notifies of a successful add
  const [userAdded, setUserAdded] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  // ** Loading State (Add this locally if not in store, or use store.loading)
  // Assuming your store has a 'loading' boolean. If not, you can create a local one.
  const isLoading = store.loading || false; 

  // ** Toggle Functions
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)
  const toggleEditModal = () => setEditModalOpen(!editModalOpen)

  // ** 1. Search Handling
  const handleFilter = valOrEvent => {
    // Accept either an event or a string
    const raw = valOrEvent && valOrEvent.target ? valOrEvent.target.value : valOrEvent
    const newTerm = (raw || '').toString().trim()
    // Avoid redundant updates
    if (newTerm === searchTerm) return
    setSearchTerm(newTerm)
    if (currentPage !== 1) setCurrentPage(1)
  }

  // ** 2. Effect to Trigger Search (Debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      const q = (searchTerm && searchTerm.toString().trim()) || undefined
      dispatch(
        getUsers({
          sort,
          sortColumn,
          q,
          page: currentPage,
          perPage: rowsPerPage
        })
      )
    }, 500)

    return () => clearTimeout(timer)
  }, [dispatch, sort, sortColumn, currentPage, rowsPerPage, searchTerm])

  // Ensure we load the full list for stats on mount
  useEffect(() => {
    dispatch(getAllUsers())
  }, [dispatch])

  // ** 3. Pagination Handling
  const handlePagination = page => {
    setCurrentPage(page.selected + 1)
  }

  const handlePerPage = e => {
    setRowsPerPage(parseInt(e.currentTarget.value))
    setCurrentPage(1)
  }

  const handleSort = (column, sortDirection) => {
    setSort(sortDirection)
    setSortColumn(column.sortField)
  }

  // ** 4. Export Functions
  function convertArrayOfObjectsToCSV(array) {
    let result
    const columnDelimiter = ','
    const lineDelimiter = '\n'
    if (!array || array.length === 0) return ''
    const keys = Object.keys(array[0])
    result = ''
    result += keys.join(columnDelimiter)
    result += lineDelimiter
    array.forEach(item => {
      let ctr = 0
      keys.forEach(key => {
        if (ctr > 0) result += columnDelimiter
        result += item[key]
        ctr++
      })
      result += lineDelimiter
    })
    return result
  }

  function downloadCSV(array) {
    const link = document.createElement('a')
    let csv = convertArrayOfObjectsToCSV(array)
    if (csv === null) return
    const filename = 'users_export.csv'
    if (!csv.match(/^data:text\/csv/i)) {
      csv = `data:text/csv;charset=utf-8,${csv}`
    }
    link.setAttribute('href', encodeURI(csv))
    link.setAttribute('download', filename)
    link.click()
  }

  // ** 5. Refresh Data
  const refreshData = () => {
    dispatch(getAllUsers())
    dispatch(getUsers({ sort, sortColumn, q: searchTerm, page: currentPage, perPage: rowsPerPage }))
  }

  // ** 6. Columns
  const columns = makeColumns({
    onEdit: user => {
      setSelectedUser(user)
      setEditModalOpen(true)
    },
    refreshData
  })

  // ** 7. Custom Pagination
  const CustomPagination = () => {
    const count = Number(Math.ceil(store.total / rowsPerPage))

    return (
      <ReactPaginate
        previousLabel={''}
        nextLabel={''}
        pageCount={count || 1}
        activeClassName='active'
        forcePage={currentPage !== 0 ? currentPage - 1 : 0}
        onPageChange={page => handlePagination(page)}
        pageClassName={'page-item'}
        nextLinkClassName={'page-link'}
        nextClassName={'page-item next'}
        previousClassName={'page-item prev'}
        previousLinkClassName={'page-link'}
        pageLinkClassName={'page-link'}
        containerClassName={'pagination react-paginate justify-content-end my-2 pe-1'}
      />
    )
  }

  // --- Stats counts ---
  const allUsers = store.allData || []
  const totalUsers = allUsers.length
  // Tolerant active check: support multiple possible backend field names
  const isUserActive = u =>
    !!(
      u.isActive === true ||
      u.status === true ||
      u.active === true ||
      u.enabled === true ||
      // fallback: some schemas store `status` as 'active'/'inactive'
      (typeof u.status === 'string' && u.status.toLowerCase() === 'active')
    )
  const activeUsers = allUsers.filter(isUserActive).length
  const inactiveUsers = totalUsers - activeUsers

  // When a new user is added, show message and refresh via refreshData (useEffect)
  useEffect(() => {
    if (!userAdded) return
    setSuccessMessage('User added successfully')
    // refreshData() already calls getAllUsers and getUsers
    refreshData()
    const t = setTimeout(() => {
      setSuccessMessage('')
      setUserAdded(false)
    }, 3000)
    return () => clearTimeout(t)
  }, [userAdded]) // eslint-disable-line

  // Helper to show success and refresh table
  const handleUserAdded = added => {
    if (!added) return
    // Refresh data (stats + current page)
    refreshData()
    // Show a brief success toast/message
    setSuccessMessage('User added successfully')
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  return (
    <Fragment>
      {successMessage && (
        <Row className='mb-2'>
          <Col>
            <Alert color='success' className='mb-0'>
              {successMessage}
            </Alert>
          </Col>
        </Row>
      )}
      {/* Stats Area */}
      <Row className='mb-2'>
        <Col lg='4' sm='6'>
          <StatsHorizontal color='primary' statTitle='Total Users' icon={<Users size={20} />} renderStats={<h3 className='fw-bolder mb-75'>{totalUsers}</h3>} />
        </Col>
        <Col lg='4' sm='6'>
          <StatsHorizontal color='danger' statTitle='Inactive Users' icon={<UserX size={20} />} renderStats={<h3 className='fw-bolder mb-75'>{inactiveUsers}</h3>} />
        </Col>
        <Col lg='4' sm='6'>
          <StatsHorizontal color='success' statTitle='Active Users' icon={<CheckCircle size={20} />} renderStats={<h3 className='fw-bolder mb-75'>{activeUsers}</h3>} />
        </Col>
      </Row>

      <Card className='overflow-hidden'>
        <CardHeader className='flex-md-row flex-column align-md-items-center align-items-start border-bottom'>
          <CardTitle tag='h4'>User List</CardTitle>
          <div className='d-flex mt-md-0 mt-1'>
            <UncontrolledButtonDropdown>
              <DropdownToggle color='secondary' caret outline>
                <Share size={15} />
                <span className='align-middle ms-50'>Export</span>
              </DropdownToggle>
              <DropdownMenu>
                <DropdownItem className='w-100'>
                  <Printer size={15} />
                  <span className='align-middle ms-50'>Print</span>
                </DropdownItem>
                <DropdownItem className='w-100' onClick={() => downloadCSV(store.allData)}>
                  <FileText size={15} />
                  <span className='align-middle ms-50'>CSV</span>
                </DropdownItem>
                <DropdownItem className='w-100'>
                  <Grid size={15} />
                  <span className='align-middle ms-50'>Excel</span>
                </DropdownItem>
                <DropdownItem className='w-100'>
                  <File size={15} />
                  <span className='align-middle ms-50'>PDF</span>
                </DropdownItem>
                <DropdownItem className='w-100'>
                  <Copy size={15} />
                  <span className='align-middle ms-50'>Copy</span>
                </DropdownItem>
              </DropdownMenu>
            </UncontrolledButtonDropdown>
            <Button className='ms-2' color='primary' onClick={toggleSidebar}>
              <Plus size={15} />
              <span className='align-middle ms-50'>Add User</span>
            </Button>
          </div>
        </CardHeader>

        <div className='react-dataTable'>
          <DataTable
            noHeader
            subHeader
            sortServer
            pagination
            responsive
            paginationServer
            columns={columns}
            onSort={handleSort}
            sortIcon={<ChevronDown />}
            className='react-dataTable'
            paginationComponent={CustomPagination}
            data={store.data || []}
            // ✅ Added progressPending to show loading spinner during search
            progressPending={isLoading} 
            // ✅ Explicitly set default page to sync with CustomPagination
            paginationDefaultPage={currentPage}
            subHeaderComponent={
              <CustomHeader
                searchTerm={searchTerm}
                rowsPerPage={rowsPerPage}
                handleFilter={handleFilter}
                handlePerPage={handlePerPage}
              />
            }
          />
        </div>
      </Card>

      <EditUserModal
        isOpen={editModalOpen}
        toggle={toggleEditModal}
        user={selectedUser}
        onUpdated={refreshData}
      />
      
      <SidebarNewUsers 
        open={sidebarOpen} 
        toggleSidebar={toggleSidebar} 
        onAdded={handleUserAdded}
      />
    </Fragment>
  )
}

export default UsersList