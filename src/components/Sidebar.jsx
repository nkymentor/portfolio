import React, { useState } from 'react';

const Sidebar = ({ activePage, setActivePage }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showLogin, setShowLogin] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const handleNavClick = (page) => {
        setActivePage(page);
        setIsMobileMenuOpen(false);
    };

    const handleBlogAccess = () => {
        const correctPassword = "Airtel@123";
        const maxAttempts = 3;
        let attempts = parseInt(localStorage.getItem('loginAttempts') || '0');

        if (attempts >= maxAttempts) {
            alert("Access blocked. Too many failed attempts.");
            window.location.href = "https://poki.com/";
            return;
        }

        const password = prompt("Enter Password to Access Blog:");
        if (password === correctPassword) {
            localStorage.setItem('loginAttempts', '0');
            handleNavClick('blog');
        } else {
            if (password !== null) {
                attempts++;
                localStorage.setItem('loginAttempts', attempts);
                alert(`Incorrect Password. Attempt ${attempts} of ${maxAttempts}.`);
                if (attempts >= maxAttempts) {
                    alert("Too many failed attempts. Redirecting...");
                    window.location.href = "https://poki.com/";
                }
            }
        }
    };

    return (
        <header className="header" id="navbar-collapse-toggle">
            {/* Fixed Navigation Starts */}
            <ul id="desktop-nav" className="icon-menu d-none d-lg-block">
                <li className={`icon-box desktop-nav-element ${activePage === 'home' ? 'active' : ''}`} onClick={() => handleNavClick('home')}>
                    <i className="fa fa-home"></i>
                    <div>
                        <h2>Home</h2>
                    </div>
                </li>
                <li className={`icon-box desktop-nav-element ${activePage === 'about' ? 'active' : ''}`} onClick={() => handleNavClick('about')}>
                    <i className="fa fa-user"></i>
                    <div>
                        <h2>About</h2>
                    </div>
                </li>
                <li className={`icon-box desktop-nav-element ${activePage === 'portfolio' ? 'active' : ''}`} onClick={() => handleNavClick('portfolio')}>
                    <i className="fa fa-briefcase"></i>
                    <div>
                        <h2>Portfolio</h2>
                    </div>
                </li>
                <li className={`icon-box desktop-nav-element ${activePage === 'contact' ? 'active' : ''}`} onClick={() => handleNavClick('contact')}>
                    <i className="fa fa-envelope-open"></i>
                    <div>
                        <h2>Contact</h2>
                    </div>
                </li>
                {/* login pop */}
                <li className="icon-box desktop-nav-element" onClick={handleBlogAccess}>
                    <i className="fa fa-comments"></i>
                    <div>
                        <h2>Download</h2>
                    </div>
                </li>
            </ul>
            {/* Fixed Navigation Ends */}

            {/* Mobile Menu Starts */}
            <nav className="d-block d-lg-none">
                <div className="inputmobile" id="inputmobile">
                    <div id="trigger-mobile" className={`trigger-mobile ${isMobileMenuOpen ? 'show-menu' : ''}`} onClick={toggleMobileMenu}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    <ul className={`list-unstyled ${isMobileMenuOpen ? 'hide-list' : ''}`} id="mobile-nav">
                        <li className={`mobile-nav-element home-link ${activePage === 'home' ? 'active' : ''}`} onClick={() => handleNavClick('home')}>
                            <div>
                                <i className="fa fa-home"></i>
                                <span>Home</span>
                            </div>
                        </li>
                        <li className={`mobile-nav-element ${activePage === 'about' ? 'active' : ''}`} onClick={() => handleNavClick('about')}>
                            <div>
                                <i className="fa fa-user"></i>
                                <span>About</span>
                            </div>
                        </li>
                        <li className={`mobile-nav-element ${activePage === 'portfolio' ? 'active' : ''}`} onClick={() => handleNavClick('portfolio')}>
                            <div>
                                <i className="fa fa-briefcase"></i>
                                <span>Portfolio</span>
                            </div>
                        </li>
                        <li className={`mobile-nav-element ${activePage === 'contact' ? 'active' : ''}`} onClick={() => handleNavClick('contact')}>
                            <div>
                                <i className="fa fa-envelope-open"></i>
                                <span>Contact</span>
                            </div>
                        </li>
                        <li className="mobile-nav-element" onClick={handleBlogAccess}>
                            <div>
                                <i className="fa fa-comments"></i>
                                <span>Download</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </nav>
            {/* Mobile Menu Ends */}
        </header>
    );
};

export default Sidebar;
