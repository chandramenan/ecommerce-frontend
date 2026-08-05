import { useSelector } from "react-redux";
import { selectCurrentUser, selectIsAuthenticated, selectIsAdmin } from "../app/authSlice";

export default function useAuth() {
  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isAdmin = useSelector(selectIsAdmin);
  return { user, isAuthenticated, isAdmin };
}
