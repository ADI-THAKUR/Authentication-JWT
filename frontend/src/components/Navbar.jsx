import { useNavigate } from "react-router-dom";

const Navbar = () => {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };

    return (

        <div>

            <button onClick={logout}>

                Logout

            </button>

        </div>

    );

};

export default Navbar;