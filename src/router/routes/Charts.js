import { lazy } from 'react'

const ApexCharts = lazy(() => import('../../views/charts/apex'))
const ChartJS = lazy(() => import('../../views/charts/chart-js'))


const ChartMapsRoutes = [
  {
    path: '/charts/apex',
    element: <ApexCharts />
  },
  {
    path: '/charts/chartjs',
    element: <ChartJS />
  },
  
]

export default ChartMapsRoutes
