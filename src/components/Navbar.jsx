import { Link } from "react-router-dom";
import React from "react";

class Navbar extends React.Component {
    render() {
        return (
            <nav>
                <Link to="/">Dashboard</Link> |
                <Link to="/add"> Add</Link> |
                <Link to="/history"> History</Link> |
                <Link to="/reports"> Reports</Link> |
                <Link to="/settings"> Settings</Link>
            </nav>
        );
    }
}

export default Navbar;