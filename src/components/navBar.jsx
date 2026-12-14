import { Link, NavLink, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "../links";
import './background.css';


export function NavBar() {
    // Follow the OS setting until the visitor picks one, then remember it
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem("theme");
        if (saved === "light" || saved === "dark") return saved;
        return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    });
    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        document.documentElement.style.colorScheme = theme;
    }, [theme]);
    const toggleTheme = () => {
        const next = theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", next);
        setTheme(next);
    };

    const linkClass = ({ isActive }) =>
        `dark:text-gray-300 hover:text-gray-400 hidden md:block ${isActive ? "underline underline-offset-4" : ""}`;

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    function handleMenuToggle() {
        setIsMenuOpen(!isMenuOpen);
    }

    return (
        <div className={`${theme === 'light' ? "backgroundLightMode" : "backgroundDarkMode" } flex flex-col min-h-screen ${theme} text-black dark:text-gray-300`}>
            <div className="fixed bottom-0 p-2 z-10">
                <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                    className={`w-10 h-10 rounded-full outline outline-1 flex justify-center items-center ${theme === "light" ? "bg-white outline-black" : "bg-neutral-800 outline-white"}`}
                >
                    <i className={`text-xl fa-solid ${theme === "light" ? "fa-sun" : "fa-moon"}`} aria-hidden="true"></i>
                </button>
            </div>
            { /* NAVIGATION BAR FOR LARGER SCREENS */}
            <div className="p-6 justify-center items-center">
                <nav className="container flex flex-row items-center md:space-x-4 dark:bg-neutral-900/95 bg-white/95 backdrop-blur ring-1 ring-black/10 dark:ring-white/10 text-gray-800 p-3 px-4 lg:px-9 rounded-3xl shadow-xl shadow-black/25 w-full mx-auto">
                    <Link to="/" className="text-md md:text-lg font-bold dark:text-gray-300">
                        trevor poulter
                    </Link>
                    <ul className="flex space-x-4 ">
                        <li className="hidden md:block text-gray-800">
                            <NavLink to="/" end className={linkClass}>
                                home
                            </NavLink>
                        </li>
                        {/* <li className="hidden md:block">
                            <a href="#" onClick={() => handleChange("work-experience")} className="text-gray-800 hover:text-gray-400 hidden md:block">
                                work
                            </a>
                        </li> */}
                        <li className="hidden md:block text-gray-800">
                            <NavLink to="/projects" className={linkClass}>
                                projects
                            </NavLink>
                        </li>
                        <li className="hidden md:block text-gray-800">
                            <NavLink to="/about" className={linkClass}>
                                about
                            </NavLink>
                        </li>
                        <li className="hidden md:block text-gray-800">
                            <a className="dark:text-gray-300 hover:text-gray-400 hidden md:block" href={GITHUB_URL} aria-label="GitHub">
                                <i className="fab fa-github" aria-hidden="true"></i>
                            </a>
                        </li>


                        <li className="hidden md:block text-gray-800">
                            <a className="dark:text-gray-300 hover:text-gray-400 hidden md:block" href={LINKEDIN_URL} aria-label="LinkedIn">
                                <i className="fab fa-linkedin-in" aria-hidden="true"></i>
                            </a>
                        </li>

                        <li className="hidden md:block text-gray-800">
                            <a className="dark:text-gray-300 hover:text-gray-400 hidden md:block" href={RESUME_URL} download="resume.pdf" aria-label="Résumé (PDF)">
                                <i className="fa fa-file-pdf" aria-hidden="true"></i>
                            </a>
                        </li>
                    </ul>
                    <ul className="ml-auto mr-2 md:hidden text-gray-800">

                        <li className="md:hidden">
                            <button type="button" onClick={handleMenuToggle} aria-label="Open menu" aria-expanded={isMenuOpen} className="p-1">
                                <i className="text-black dark:text-gray-300 hover:text-gray-400 fa-solid fa-bars" aria-hidden="true"></i>
                            </button>
                        </li>
                    </ul>
                </nav>
            </div >


            {
                /* MENU FOR SMALLER SCREENS */
            }
            {isMenuOpen && (
                <div onClick={handleMenuToggle} className="fixed top-0 left-0 w-screen h-screen bg-black bg-opacity-50 flex justify-center items-center">
                    <ul className="flex flex-col space-y-4 text-center">
                        <li>
                            <i className="fa-solid fa-x text-6xl text-white hover:text-gray-400" onClick={handleMenuToggle}></i>
                        </li>
                        <li>
                            <Link to="/" onClick={handleMenuToggle} className="text-6xl text-white hover:text-gray-400">
                                home
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" onClick={handleMenuToggle} className="text-6xl text-white hover:text-gray-400">
                                about
                            </Link>
                        </li>
                        <li>
                            <Link to="/projects" onClick={handleMenuToggle} className="text-6xl text-white hover:text-gray-400">
                                projects
                            </Link>
                        </li>
                        <li>
                            <a href={RESUME_URL} download="resume.pdf" onClick={handleMenuToggle} className="text-6xl text-white hover:text-gray-400">
                                <i className="fa fa-file-pdf"></i> resume
                            </a>
                        </li>
                    </ul>
                </div>
            )}
            <div className="flex flex-grow overflow-auto">
                <Outlet />
            </div>

        </div>
    );
}

export default NavBar;