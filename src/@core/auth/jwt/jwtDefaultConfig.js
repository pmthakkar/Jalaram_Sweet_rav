// ** Auth Endpoints
export default {
  loginEndpoint: 'http://localhost:5546/api/admins/login',
  registerEndpoint: 'http://localhost:5546/api/admins/register',
refreshEndpoint: 'http://localhost:5546/api/admins/refresh-token',

  // logoutEndpoint: '/jwt/logout',

  // ** This will be prefixed in authorization header with token
  // ? e.g. Authorization: Bearer <token>
  tokenType: 'Bearer',

  // ** Value of this property will be used as key to store JWT token in storage
  storageTokenKeyName: 'accessToken',
  storageRefreshTokenKeyName: 'refreshToken'
}
