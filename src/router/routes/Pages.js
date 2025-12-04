import { lazy } from 'react'
import { Navigate } from 'react-router-dom'

const Faq = lazy(() => import('../../views/pages/faq'))


const Error = lazy(() => import('../../views/pages/misc/Error'))



const NotAuthorized = lazy(() => import('../../views/pages/misc/NotAuthorized'))


const PagesRoutes = [
  
  {
    path: '/pages/faq',
    element: <Faq />
  },
  
  
  
 
 
  
  
  {
    path: '/misc/not-authorized',
    element: <NotAuthorized />,
    meta: {
      publicRoute: true,
      layout: 'blank'
    }
  },
 
  {
    path: '/misc/error',
    element: <Error />,
    meta: {
      publicRoute: true,
      layout: 'blank'
    }
  }
]

export default PagesRoutes
