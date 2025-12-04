import { lazy } from 'react'



const Pagination = lazy(() => import('../../views/extensions/pagination'))
const SweetAlert = lazy(() => import('../../views/extensions/sweet-alert'))

const AccessControl = lazy(() => import('../../views/extensions/access-control'))
const ReactHotToast = lazy(() => import('../../views/extensions/react-hot-toasts'))

const ImportComponent = lazy(() => import('../../views/extensions/import-export/Import'))
const ExportComponent = lazy(() => import('../../views/extensions/import-export/Export'))
const ExportSelected = lazy(() => import('../../views/extensions/import-export/ExportSelected'))

const ExtensionsRoutes = [
  {
    element: <SweetAlert />,
    path: '/extensions/sweet-alert'
  },
  {
    element: <ReactHotToast />,
    path: '/extensions/react-hot-toasts'
  },
  
  
 

  {
    path: '/access-control',
    element: <AccessControl />,
    meta: {
      action: 'read',
      resource: 'ACL'
    }
  },
  
  {
    element: <Pagination />,
    path: '/extensions/pagination'
  },
  {
    element: <ImportComponent />,
    path: '/extensions/import'
  },
  {
    element: <ExportComponent />,
    path: '/extensions/export'
  },
  {
    element: <ExportSelected />,
    path: '/extensions/export-selected'
  },
  
]

export default ExtensionsRoutes
