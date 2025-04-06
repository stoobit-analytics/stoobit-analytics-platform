import { Box } from "@mui/material"
import { NavLink } from "react-router";

const RegisterPage: React.FC = () => {
  return (
        <Box>
            <h1>Register Page</h1>
            <NavLink to="/signin" end>
                Already have an account? Sign In here...
            </NavLink>
        </Box>
    );
}

export default RegisterPage;