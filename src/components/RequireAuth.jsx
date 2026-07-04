import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

export default function RequireAuth({ children, allowedRoles }) {
  const userInfo = useSelector((state) => state.auth.userInfo)

  if (!userInfo) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles?.length && !allowedRoles.includes(userInfo.role)) {
    return <Navigate to="/" replace />
  }

  return children
}
