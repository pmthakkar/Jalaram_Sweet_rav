import { Fragment, useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ReactPaginate from 'react-paginate'
import DataTable from 'react-data-table-component'
import { ChevronDown, ShoppingBag, CheckCircle, Clock } from 'react-feather'
import { useNavigate } from 'react-router-dom'
import { columns as makeColumns } from './columns'
import { getAllProducts, getProducts } from './store'
import EditProductModal from './EditProductModal'


import {
  CardHeader,
  CardBody,
  CardTitle,
  Row,
  Col,
  Card,
  Input,
  Button
} from 'reactstrap'

import StatsHorizontal from '@components/widgets/stats/StatsHorizontal'
import '@styles/react/libs/tables/react-dataTable-component.scss'
import SidebarNewProducts from './Sidebar'

const CustomHeader = ({ searchTerm, rowsPerPage, handleFilter, handlePerPage }) => (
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
          <label className='mb-0' htmlFor='search-invoice'>
            Search:
          </label>
          <Input
            id='search-invoice'
            className='ms-50 w-100'
            type='text'
            value={searchTerm}
            onChange={handleFilter} // pass native event
            placeholder='Search product...'
          />
        </div>
      </Col>
    </Row>
  </div>
)

const ProductsList = () => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.products)
  const navigate = useNavigate()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [editModalOpen, setEditModalOpen] = useState(false)

  const [sort, setSort] = useState('desc')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortColumn, setSortColumn] = useState('_id')

  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)
  const toggleEditModal = () => setEditModalOpen(!editModalOpen)

  const refreshData = () => {
    // Normalize q and refresh both lists
    const q = (searchTerm && searchTerm.toString().trim()) || undefined
    dispatch(getAllProducts())
    dispatch(getProducts({ sort, sortColumn, q, page: currentPage, perPage: rowsPerPage }))
  }

  const columns = makeColumns({
    onEdit: product => {
      setSelectedProduct(product)
      setEditModalOpen(true)
    },
    refreshData // ✅ pass refresh function
  })

  // load full list for stats once
  useEffect(() => {
    dispatch(getAllProducts())
  }, [dispatch])

  // Debounced paginated fetch (runs when filters/sort/page change)
  useEffect(() => {
    const timer = setTimeout(() => {
      const q = (searchTerm && searchTerm.toString().trim()) || undefined
      dispatch(getProducts({ sort, sortColumn, q, page: currentPage, perPage: rowsPerPage }))
    }, 300)
    return () => clearTimeout(timer)
  }, [dispatch, sort, sortColumn, currentPage, rowsPerPage, searchTerm])

  // Pagination & Filter Handlers
  const handlePagination = page => {
    // only update state; effect will fetch
    setCurrentPage(page.selected + 1)
  }

  const handlePerPage = e => {
    const value = parseInt(e.currentTarget.value)
    setRowsPerPage(value)
    setCurrentPage(1)
  }

  const handleFilter = valOrEvent => {
    // Accept either an event or a string
    const raw = valOrEvent && valOrEvent.target ? valOrEvent.target.value : valOrEvent
    const newTerm = (raw || '').toString().trim()
    if (newTerm === searchTerm) return
    setSearchTerm(newTerm)
    setCurrentPage(1)
  }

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

  const dataToRender = () => {
    const data = Array.isArray(store.data) ? store.data : []
    const all = Array.isArray(store.allData) ? store.allData : []
    if (data.length > 0) return data
    if (data.length === 0 && searchTerm) return []
    return all.slice(0, rowsPerPage)
  }

  const handleSort = (column, sortDirection) => {
    setSort(sortDirection)
    setSortColumn(column.sortField)
    setCurrentPage(1)
  }

  // --- Stats counts using store.allData ---
  const allProducts = store.allData || []
  const totalProducts = allProducts.length
  const activeProducts = allProducts.filter(p => p.isActive).length
  const inactiveProducts = totalProducts - activeProducts

  return (
    <Fragment>
      {/* --- Stats Row --- */}
      <Row className='mb-2'>
        <Col lg='4' sm='6'>
          <StatsHorizontal
            color='primary'
            statTitle='Total Products'
            icon={<ShoppingBag size={20} />}
            renderStats={<h3 className='fw-bolder mb-75'>{totalProducts}</h3>}
          />
        </Col>
        <Col lg='4' sm='6'>
          <StatsHorizontal
            color='danger'
            statTitle='Out of Stock'
            icon={<Clock size={20} />}
            renderStats={<h3 className='fw-bolder mb-75'>{inactiveProducts}</h3>}
          />
        </Col>
        <Col lg='4' sm='6'>
          <StatsHorizontal
            color='success'
            statTitle='Active Products'
            icon={<CheckCircle size={20} />}
            renderStats={<h3 className='fw-bolder mb-75'>{activeProducts}</h3>}
          />
        </Col>
      </Row>

      {/* --- Product Table Card --- */}
      <Card className='mb-2'>
        <CardHeader className='d-flex justify-content-between align-items-center'>
          <CardTitle tag='h4'>Product List</CardTitle>
          <Button color='primary' onClick={toggleSidebar}>
            + Add Product
          </Button>
        </CardHeader>
        <CardBody>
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
              data={dataToRender()}
              subHeaderComponent={
                <CustomHeader
                  searchTerm={searchTerm}
                  rowsPerPage={rowsPerPage}
                  handleFilter={handleFilter}
                  handlePerPage={handlePerPage}
                />

              }
            />
             <EditProductModal
  isOpen={editModalOpen}
  toggle={toggleEditModal}
  product={selectedProduct}
  onUpdated={() => {
    refreshData()
  }}
/>

          </div>
        </CardBody>
      </Card>

      <SidebarNewProducts
  open={sidebarOpen}
  toggleSidebar={toggleSidebar}
  onAdded={() => {
    refreshData()
  }}
/>
    </Fragment>
  )
}

export default ProductsList
