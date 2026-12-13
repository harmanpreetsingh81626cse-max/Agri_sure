import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/Auth";
import type { RootState, AppDispatch } from "../store/Store";
import "./Auth.css";

function Profile() {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>My Profile</h2>
        <p>Welcome, {user.name}!</p>

        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Profile;