// ** Icons Import
import { PieChart, Circle } from 'react-feather'

export default [
  {
    header: 'Charts'
  },
  {
    id: 'charts',
    title: 'Charts',
    badge: 'light-danger',
    badgeText: '2',
    icon: <PieChart size={20} />,
    children: [
      {
        id: 'apex',
        title: 'Apex',
        icon: <Circle size={12} />,
        navLink: '/charts/apex'
      },
      {
        id: 'chartJs',
        title: 'ChartJS',
        icon: <Circle size={12} />,
        navLink: '/charts/chartjs'
      },
      
    ]
  }
]
