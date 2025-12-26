import React from 'react';

const Home = ({ isActive, setActivePage }) => {
    return (
        <div className={`page ${isActive ? 'page--current' : ''}`} id="home">
            <div className="home">
                <div className="container-fluid main-container container-home p-0">
                    <div className="color-block d-none d-lg-block"></div>
                    <div className="row home-details-container align-items-center">
                        <img className="d-none d-lg-block height-100vh" style={{ position: 'fixed', width: '35%' }} src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhYvFVFK8GFaiESmPDuiHsbSNWJR5fJSoojOZ1tBn0gJzi5tZHatVTDl20giU854fQY60r3i5xvmx2n840Hj-ZXkCUhD0BQw_MEIm_6zhRdi51myOgWoEtqGva5jJ_nkMtyFRG8gbgLJm26XL4LmXZwk_OtyZF4C5i0xkHTVgUZwZVobbF3vUFv0gF7bXbs/s1600/Frequency%20sepration.tif" alt="main image for desktop" />
                        <div className="col-12 col-lg-8 offset-lg-4 home-details text-left text-sm-center text-lg-left">
                            <div>
                                <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-lJHXVK6ocI5ivIWrDr_VNgM7AvlIeSwRkYZUBetazL7vvtIJGr1RLJjAbbgPQ4-yiuQkPAF0cjdrdj3-41ini0Mb8NRHybQ5d1GrC9bPeb-yvTgc91cxKvETjTgDVoJiW5CSVyq8S32RX9kHTtyxt-MgI7mgcu_F-lb9jhmkPh-fRzMtfCOemRV6lbmR/s1600/img-mobile.tif" className="img-fluid main-img-mobile d-block d-sm-none" alt="my picture" />
                                <h1 className="text-uppercase poppins-font">I'm Naveen.<span>Graphic Designer</span>
                                </h1>
                                <p className="open-sans-font">"Hi, I'm Naveen. I turn complex ideas into elegant, intuitive designs that engage and inspire. Dedicated to high standards and creative excellence, I deliver visual solutions that drive your brand forward."</p>
                                <a id="link-about" className="button" onClick={() => setActivePage('about')}>
                                    <span className="button-text">more about me</span>
                                    <span className="button-icon fa fa-arrow-right"></span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
