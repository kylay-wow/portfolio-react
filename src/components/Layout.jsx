
import { NavLink, Outlet, Link } from 'react-router-dom'
import ScrollToSection from './ScrollToSection'

function Layout() {
    return (
        <>
            <ScrollToSection />

            <header className="site-header">
                <Link className="name" to="/">
                    K<span>.</span>G
                </Link>

                <nav className="nav-bar" aria-label="Main navigation">
                    <NavLink to="/about">
                        ABOUT <span>01</span>
                    </NavLink>

                    <NavLink to="/projects">
                        PROJECTS <span>02</span>
                    </NavLink>

                    <NavLink to="/contact">
                        CONTACT <span>03</span>
                    </NavLink>
                </nav>

                <span className="header-status">
                    <span className="status-dot"></span>
                    PORTFOLIO / 2026
                </span>
            </header>

            <main className="main">
                <Outlet />
            </main>
        </>
    )
}

export default Layout
