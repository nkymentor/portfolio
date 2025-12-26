import React from 'react';

const About = ({ isActive }) => {
    return (
        <div className={`page ${isActive ? 'page--current' : ''}`} id="about">
            {/* Section Title Starts */}
            <div className="title-section text-left text-sm-center">
                <h2>ABOUT <span>ME</span>
                </h2>
                <span className="title-bg">Resume</span>
            </div>
            {/* Section Title Ends */}
            <div className="about">
                <div className="main-content">
                    <div className="container">
                        <div className="row">
                            {/* Personal Info Starts */}
                            <div className="col-12 col-lg-5 col-xl-6">
                                <div className="row">
                                    <div className="col-12">
                                        <h3 className="text-uppercase custom-title mb-0 ft-wt-600">personal infos</h3>
                                    </div>
                                    <div className="col-12 d-block d-sm-none">
                                        <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjT0GFRAVBuZIkF3SQtRuaCna74JghhEKJPmM7IStKlLscWKRCWS1gdm3m-EAc1nP2-k1TqHqX6rsnecdKOlGdvzJTliTDf-Aw1vXBh41QOYWddFsUH-qCk1HIRraLKZTDSeic1UdDBdAj5oaT-M6fvym_izDXhefUHW7DD2nK1xiKE9Zj3W-R8tbqWW4UE/s1600/img-mobile.jpg" className="img-fluid main-img-mobile" alt="my picture" />
                                    </div>
                                    <div className="col-6">
                                        <ul className="about-list list-unstyled open-sans-font">
                                            <li>
                                                <span className="title">first name :</span>
                                                <span className="value d-block d-sm-inline-block d-lg-block d-xl-inline-block">Naveen</span>
                                            </li>
                                            <li>
                                                <span className="title">last name :</span>
                                                <span className="value d-block d-sm-inline-block d-lg-block d-xl-inline-block">Yadav</span>
                                            </li>
                                            <li>
                                                <span className="title">Age :</span>
                                                <span className="value d-block d-sm-inline-block d-lg-block d-xl-inline-block">25 Years</span>
                                            </li>
                                            <li>
                                                <span className="title">Nationality :</span>
                                                <span className="value d-block d-sm-inline-block d-lg-block d-xl-inline-block">Indian</span>
                                            </li>
                                            <li>
                                                <span className="title">Freelance :</span>
                                                <span className="value d-block d-sm-inline-block d-lg-block d-xl-inline-block">Available</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-6">
                                        <ul className="about-list list-unstyled open-sans-font">
                                            <li>
                                                <span className="title">Address :</span>
                                                <span className="value d-block d-sm-inline-block d-lg-block d-xl-inline-block">New Delhi</span>
                                            </li>
                                            <li>
                                                <span className="title">phone :</span>
                                                <span className="value d-block d-sm-inline-block d-lg-block d-xl-inline-block">+91 9718884248</span>
                                            </li>
                                            <li>
                                                <span className="title">Email :</span>
                                                <span className="value d-block d-sm-inline-block d-lg-block d-xl-inline-block">naveenyadavfbd@gmail.com</span>
                                            </li>
                                            <li>
                                                <span className="title">Skype :</span>
                                                <span className="value d-block d-sm-inline-block d-lg-block d-xl-inline-block">naveen.yadav96</span>
                                            </li>
                                            <li>
                                                <span className="title">langages :</span>
                                                <span className="value d-block d-sm-inline-block d-lg-block d-xl-inline-block">Hindi, English</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-12 mt-3">
                                        <a className="button" href="https://drive.google.com/file/d/1dKg3NC_aV4R3h1D6aOBH-I3pf9HfcanB/view?usp=sharing">
                                            <span className="button-text">Download CV</span>
                                            <span className="button-icon fa fa-download"></span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            {/* Personal Info Ends */}
                            {/* Boxes Starts */}
                            <div className="col-12 col-lg-7 col-xl-6 mt-5 mt-lg-0">
                                <div className="row">
                                    <div className="col-6">
                                        <div className="box-stats with-margin">
                                            <h3 className="poppins-font position-relative">5</h3>
                                            <p className="open-sans-font m-0 position-relative text-uppercase">years of <span className="d-block">experience</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="box-stats with-margin">
                                            <h3 className="poppins-font position-relative">100</h3>
                                            <p className="open-sans-font m-0 position-relative text-uppercase">completed <span className="d-block">projects</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="box-stats">
                                            <h3 className="poppins-font position-relative">5</h3>
                                            <p className="open-sans-font m-0 position-relative text-uppercase">Happy <span className="d-block">customers</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="box-stats">
                                            <h3 className="poppins-font position-relative">10</h3>
                                            <p className="open-sans-font m-0 position-relative text-uppercase">Team<span className="d-block">Member</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Boxes Ends */}
                        </div>
                        <hr className="separator" />
                        {/* Skills Starts */}
                        <div className="row">
                            <div className="col-12">
                                <h3 className="text-uppercase pb-4 pb-sm-5 mb-3 mb-sm-0 text-left text-sm-center custom-title ft-wt-600">My Skills</h3>
                            </div>
                            <div className="col-6 col-md-3 mb-3 mb-sm-5">
                                <div className="c100 p90">
                                    <span>90%</span>
                                    <div className="slice">
                                        <div className="bar"></div>
                                        <div className="fill"></div>
                                    </div>
                                </div>
                                <h6 className="text-uppercase open-sans-font text-center mt-2 mt-sm-4">Illustrator</h6>
                            </div>
                            <div className="col-6 col-md-3 mb-3 mb-sm-5">
                                <div className="c100 p89">
                                    <span>89%</span>
                                    <div className="slice">
                                        <div className="bar"></div>
                                        <div className="fill"></div>
                                    </div>
                                </div>
                                <h6 className="text-uppercase open-sans-font text-center mt-2 mt-sm-4">Photoshop</h6>
                            </div>
                            <div className="col-6 col-md-3 mb-3 mb-sm-5">
                                <div className="c100 p70">
                                    <span>70%</span>
                                    <div className="slice">
                                        <div className="bar"></div>
                                        <div className="fill"></div>
                                    </div>
                                </div>
                                <h6 className="text-uppercase open-sans-font text-center mt-2 mt-sm-4">InDesign</h6>
                            </div>
                            <div className="col-6 col-md-3 mb-3 mb-sm-5">
                                <div className="c100 p66">
                                    <span>66%</span>
                                    <div className="slice">
                                        <div className="bar"></div>
                                        <div className="fill"></div>
                                    </div>
                                </div>
                                <h6 className="text-uppercase open-sans-font text-center mt-2 mt-sm-4">After Effects</h6>
                            </div>
                            <div className="col-6 col-md-3 mb-3 mb-sm-5">
                                <div className="c100 p95">
                                    <span>95%</span>
                                    <div className="slice">
                                        <div className="bar"></div>
                                        <div className="fill"></div>
                                    </div>
                                </div>
                                <h6 className="text-uppercase open-sans-font text-center mt-2 mt-sm-4">Premiere Pro</h6>
                            </div>
                            <div className="col-6 col-md-3 mb-3 mb-sm-5">
                                <div className="c100 p50">
                                    <span>50%</span>
                                    <div className="slice">
                                        <div className="bar"></div>
                                        <div className="fill"></div>
                                    </div>
                                </div>
                                <h6 className="text-uppercase open-sans-font text-center mt-2 mt-sm-4">Audition</h6>
                            </div>
                            <div className="col-6 col-md-3 mb-3 mb-sm-5">
                                <div className="c100 p65">
                                    <span>65%</span>
                                    <div className="slice">
                                        <div className="bar"></div>
                                        <div className="fill"></div>
                                    </div>
                                </div>
                                <h6 className="text-uppercase open-sans-font text-center mt-2 mt-sm-4">Character Animator</h6>
                            </div>
                            <div className="col-6 col-md-3 mb-3 mb-sm-5">
                                <div className="c100 p45">
                                    <span>45%</span>
                                    <div className="slice">
                                        <div className="bar"></div>
                                        <div className="fill"></div>
                                    </div>
                                </div>
                                <h6 className="text-uppercase open-sans-font text-center mt-2 mt-sm-4">2D Animation</h6>
                            </div>
                        </div>
                        {/* Skills Ends */}
                        <hr className="separator mt-1" />
                        {/* Experience & Education Starts */}
                        <div className="row">
                            <div className="col-12">
                                <h3 className="text-uppercase pb-5 mb-0 text-left text-sm-center custom-title ft-wt-600">Experience <span>&</span> Education </h3>
                            </div>
                            <div className="col-lg-6 m-15px-tb">
                                <div className="resume-box">
                                    <ul>
                                        <li>
                                            <div className="icon">
                                                <i className="fa fa-briefcase"></i>
                                            </div>
                                            <span className="time open-sans-font text-uppercase">2018 - Present</span>
                                            <h5 className="poppins-font text-uppercase">Graphic Designer <span className="place open-sans-font">Self Employed</span>
                                            </h5>
                                            <p className="open-sans-font">"As a Freelance Graphic Designer, I create impactful visuals for diverse clients, specializing in branding, web design, and print media. I manage projects from concept to completion, ensuring high-quality results that meet client goals and deadlines."</p>
                                        </li>
                                        <li>
                                            <div className="icon">
                                                <i className="fa fa-briefcase"></i>
                                            </div>
                                            <span className="time open-sans-font text-uppercase">2013 - 2018</span>
                                            <h5 className="poppins-font text-uppercase">Video Editor <span className="place open-sans-font">Freelance</span>
                                            </h5>
                                            <p className="open-sans-font">"As a Freelance Video Editor, I craft engaging video content for various clients, including promotional videos, social media clips, and corporate presentations. I handle everything from cutting and color correction to sound design and motion graphics, delivering polished final products that capture the intended message."</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-6 m-15px-tb">
                                <div className="resume-box">
                                    <ul>
                                        <li>
                                            <div className="icon">
                                                <i className="fa fa-graduation-cap"></i>
                                            </div>
                                            <span className="time open-sans-font text-uppercase">2023 - 2025</span>
                                            <h5 className="poppins-font text-uppercase">Animation & VFX <span className="place open-sans-font">Arena Animation</span>
                                            </h5>
                                            <p className="open-sans-font">"I am currently pursuing a course in Animation and VFX at Arena Animation, where I am developing skills in 2D and 3D animation, visual effects, and graphic design. This program is providing me with a strong foundation in industry-standard software and creative techniques to bring visual stories to life."</p>
                                        </li>
                                        <li>
                                            <div className="icon">
                                                <i className="fa fa-graduation-cap"></i>
                                            </div>
                                            <span className="time open-sans-font text-uppercase">2017</span>
                                            <h5 className="poppins-font text-uppercase">High School <span className="place open-sans-font">CBSE Board</span>
                                            </h5>
                                            <p className="open-sans-font">"I completed my high school education under the CBSE Board, where I built a solid academic foundation and developed a keen interest in creative arts and technology."</p>
                                        </li>
                                        <li>
                                            <div className="icon">
                                                <i className="fa fa-graduation-cap"></i>
                                            </div>
                                            <span className="time open-sans-font text-uppercase">2015</span>
                                            <h5 className="poppins-font text-uppercase">Intermediate <span className="place open-sans-font">CBSE Board</span>
                                            </h5>
                                            <p className="open-sans-font">"I completed my intermediate education under the CBSE Board, focusing on subjects that fostered my analytical skills and creativity, preparing me for further studies in design and animation."</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        {/* Experience & Education Ends */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
