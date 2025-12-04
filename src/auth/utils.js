export const isUserLoggedIn = () => {
  return (
    localStorage.getItem('userData') &&
    localStorage.getItem('accessToken')
  )
}

export const getUserData = () => JSON.parse(localStorage.getItem('userData'))

export const getHomeRouteForLoggedInUser = (role) => {
  if (role === 'admin') return '/'

  return { name: 'auth-login' }
}
