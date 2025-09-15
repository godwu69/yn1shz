import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
    return (
        <header className={styles.header}>
            <a href="/"><img src="/logo.svg" alt="logo" className={styles.logo}/></a>

            <nav>
                <ul className={styles.navList}>
                    <li>
                        <NavLink to="/" className={({ isActive }) => isActive ? styles.active : ""}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" className={({ isActive }) => isActive ? styles.active : ""}>
                            About
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact" className={({ isActive }) => isActive ? styles.active : ""}>
                            Contact
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
