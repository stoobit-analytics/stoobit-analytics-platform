import { NavLink } from "react-router";


const LandingPage: React.FC = () => {
  return (
    <nav>
      <NavLink to="/signin" end>
        Sign In
      </NavLink>
      <NavLink to="/register" end>
        Register
      </NavLink>
    </nav>
  );
}

export default LandingPage;
