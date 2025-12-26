import React from 'react';

const Contact = ({ isActive }) => {
    const sendFeedback = (event) => {
        event.preventDefault();
        // Logic to be ported from index1.html
        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData.entries());
        console.log('Feedback submitted:', data);
        alert('Thank you for your feedback! (Functionality being migrated)');
    };

    return (
        <div className={`page ${isActive ? 'page--current' : ''}`} id="contact">
            <div className="contact">
                <div className="title-section text-left text-sm-center">
                    <h2>get in <span>touch</span>
                    </h2>
                    <span className="title-bg">contact</span>
                </div>
                <div className="main-content">
                    <div className="container">
                        <div className="row">
                            {/* Left Side Starts */}
                            <div className="col-12 col-lg-4">
                                <h3 className="text-uppercase custom-title mb-0 ft-wt-600 pb-3">Don't be shy !</h3>
                                <p className="open-sans-font mb-3">Feel free to get in touch with me. I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>
                                <p className="open-sans-font custom-span-contact position-relative">
                                    <i className="fa fa-envelope-open position-absolute"></i>
                                    <span className="d-block">mail me</span>
                                    <a href="mailto:naveenyadavfbd@gmail.com" style={{ color: 'rgb(255,255,255)' }}>naveenyadavfbd@gmail.com</a>
                                </p>
                                <p className="open-sans-font custom-span-contact position-relative">
                                    <i className="fa fa-phone-square position-absolute"></i>
                                    <span className="d-block">call me</span>
                                    <a href="tel:+91 9718884248" style={{ color: 'rgb(255,255,255)' }}>+91 9718884248</a>
                                </p>
                                <ul className="social list-unstyled pt-1 mb-5">
                                    <li className="facebook">
                                        <a title="Facebook" href="#">
                                            <i className="fa fa-facebook"></i>
                                        </a>
                                    </li>
                                    <li className="twitter">
                                        <a title="Twitter" href="#">
                                            <i className="fa fa-twitter"></i>
                                        </a>
                                    </li>
                                    <li className="youtube">
                                        <a title="Youtube" href="#">
                                            <i className="fa fa-youtube"></i>
                                        </a>
                                    </li>
                                    <li className="dribbble">
                                        <a title="Dribbble" href="#">
                                            <i className="fa fa-dribbble"></i>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            {/* Left Side Ends */}
                            {/* Contact Form Starts */}
                            <div className="col-12 col-lg-8">
                                <form className="contactform" id="feedbackForm" onSubmit={sendFeedback}>
                                    <div className="contactform">
                                        <div className="row">
                                            <div className="col-12 col-md-4">
                                                <input id="name" autoComplete="off" type="text" name="name" placeholder="YOUR NAME" required />
                                            </div>
                                            <div className="col-12 col-md-4">
                                                <input id="email" autoComplete="off" type="email" name="email" placeholder="YOUR EMAIL" required />
                                            </div>

                                            <div className="col-12">
                                                <textarea id="message" name="message" placeholder="YOUR MESSAGE" required></textarea>
                                                <button type="submit" className="button" style={{ padding: '16px 35px 16px 35px' }}>
                                                    <span>Send Feedback</span>
                                                    <span className="fa fa-send" style={{ paddingLeft: '20px', paddingRight: '0px' }}></span>
                                                </button>
                                            </div>
                                            <div className="col-12 form-message">
                                                <span className="output_message text-center font-weight-600 text-uppercase"></span>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                            {/* Contact Form Ends */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
