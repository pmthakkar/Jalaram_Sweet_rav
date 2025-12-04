// ** Reducers Imports
import navbar from './navbar'
import layout from './layout'
import auth from './authentication'

import products from '@src/views/apps/products/store'
import users from '@src/views/apps/users/store'


import invoice from '@src/views/apps/invoice/store'
import calendar from '@src/views/apps/calendar/store'

import dataTables from '@src/views/tables/data-tables/store'


const rootReducer = {
  auth,
 
  users,
 products,
  navbar,
  layout,
  invoice,
  calendar,
  
  dataTables,

}

export default rootReducer
