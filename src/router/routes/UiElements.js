import { lazy } from 'react'





const CardsStatistics = lazy(() => import('../../views/ui-elements/cards/statistics'))
const CardsAnalytics = lazy(() => import('../../views/ui-elements/cards/analytics'))
const CardsActions = lazy(() => import('../../views/ui-elements/cards/actions'))


const Autocomplete = lazy(() => import('../../views/components/autocomplete'))


const Breadcrumbs = lazy(() => import('../../views/components/breadcrumbs'))


const Modal = lazy(() => import('../../views/components/modal'))

const Offcanvas = lazy(() => import('../../views/components/offcanvas'))
const Pagination = lazy(() => import('../../views/components/pagination'))







const UiElementRoutes = [
  

 
  {
    path: '/cards/statistics',
    element: <CardsStatistics />
  },
  {
    path: '/cards/analytics',
    element: <CardsAnalytics />
  },
  {
    path: '/cards/action',
    element: <CardsActions />
  },
  
  
  {
    element: <Autocomplete />,
    path: '/components/auto-complete'
  },
  
  
  
  {
    element: <Breadcrumbs />,
    path: '/components/breadcrumbs'
  },
  
  
  
  {
    element: <Modal />,
    path: '/components/modals'
  },
 
  {
    element: <Offcanvas />,
    path: '/components/offcanvas'
  },
  {
    element: <Pagination />,
    path: '/components/pagination'
  },

 
  
  
  
 
  
 
]

export default UiElementRoutes
