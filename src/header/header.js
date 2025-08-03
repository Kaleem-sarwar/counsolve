import React from "react";
import icon2 from "../assets/images/icons/icon-2.png";
import icon3 from "../assets/images/icons/icon-3.png";
import icon18 from "../assets/images/icons/icon-18.png";
import logo5 from "../assets/images/logo-5.png";
import { Link, NavLink } from "react-router-dom";
export default function Header() {
  return (
    <div>
      <header className="main-header header-style-three">
        {/* <!-- header-lower --> */}
        <div className="header-lower">
          <div className="outer-container">
            <div className="outer-box">
              <div className="menu-area">
                <figure className="logo-box">
                  <a href="index-2.html">{<img src={logo5} alt="" />}</a>
                </figure>
                {/* <!--Mobile Navigation Toggler--> */}
                <div className="mobile-nav-toggler">
                  <i className="icon-bar"></i>
                  <i className="icon-bar"></i>
                  <i className="icon-bar"></i>
                </div>
                <nav className="main-menu navbar-expand-md navbar-light">
                  <div
                    className="collapse navbar-collapse show clearfix"
                    id="navbarSupportedContent"
                  >
                    <ul className="navigation clearfix">
                      <li className="current dropdown">
                        {/* <Link to="/">Home</Link> */}
                        <ul>
                          <li>
                            {/* <a href="index.html">Home Page 01</a> */}
                            <Link to="/">Home</Link>
                          </li>
                          <li>
                            <Link to="about">About</Link>
                            {/* <a href="index-2.html">Home Page 02</a> */}
                          </li>
                          <li>
                            <NavLink to="services">Services</NavLink>
                            {/* <a href="index-3.html">Home Page 03</a> */}
                          </li>
                          <li>
                            {/* <Link to="home">Home</Link> */}
                            {/* <a href="index-4.html">Home Page 04</a> */}
                          </li>
                        </ul>
                      </li>
                      <li className="dropdown">
                        <a href="index.html">Services</a>
                        <ul>
                          <li>
                            <a href="service.html">Services</a>
                          </li>
                          <li className="dropdown">
                            <a href="index.html">Private</a>
                            <ul>
                              <li>
                                <a href="service-details.html">
                                  Traditional Consulting
                                </a>
                              </li>
                              <li>
                                <a href="service-details-2.html">
                                  Portfolio Management
                                </a>
                              </li>
                              <li>
                                <a href="service-details-3.html">
                                  Asset Allocation
                                </a>
                              </li>
                              <li>
                                <a href="service-details-4.html">
                                  Risk Management
                                </a>
                              </li>
                              <li>
                                <a href="service-details-5.html">
                                  Policy Development
                                </a>
                              </li>
                              <li>
                                <a href="service-details-6.html">
                                  Fiduciary Consulting
                                </a>
                              </li>
                            </ul>
                          </li>
                          <li className="dropdown">
                            <a href="index.html">Institution</a>
                            <ul>
                              <li>
                                <a href="service-details-7.html">
                                  Traditional Consulting
                                </a>
                              </li>
                              <li>
                                <a href="service-details-8.html">
                                  Portfolio Management
                                </a>
                              </li>
                              <li>
                                <a href="service-details-9.html">
                                  Asset Allocation
                                </a>
                              </li>
                              <li>
                                <a href="service-details-10.html">
                                  Risk Management
                                </a>
                              </li>
                              <li>
                                <a href="service-details-11.html">
                                  Policy Development
                                </a>
                              </li>
                              <li>
                                <a href="service-details-12.html">
                                  Fiduciary Consulting
                                </a>
                              </li>
                            </ul>
                          </li>
                          <li className="dropdown">
                            <a href="index.html">Retirement</a>
                            <ul>
                              <li>
                                <a href="service-details-13.html">
                                  Traditional Consulting
                                </a>
                              </li>
                              <li>
                                <a href="service-details-14.html">
                                  Portfolio Management
                                </a>
                              </li>
                              <li>
                                <a href="service-details-15.html">
                                  Asset Allocation
                                </a>
                              </li>
                              <li>
                                <a href="service-details-16.html">
                                  Risk Management
                                </a>
                              </li>
                              <li>
                                <a href="service-details-17.html">
                                  Policy Development
                                </a>
                              </li>
                              <li>
                                <a href="service-details-18.html">
                                  Fiduciary Consulting
                                </a>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                      <li className="dropdown">
                        <a href="index.html">Projects</a>
                        <ul>
                          <li>
                            <a href="project.html">3 Columns</a>
                          </li>
                          <li>
                            <a href="project-2.html">2 Columns</a>
                          </li>
                          <li>
                            <a href="project-3.html">Masonry</a>
                          </li>
                          <li>
                            <a href="project-details.html">Project Details</a>
                          </li>
                        </ul>
                      </li>
                      <li className="dropdown">
                        <a href="index.html">Blog</a>
                        <ul>
                          <li>
                            <a href="blog.html">Grid View</a>
                          </li>
                          <li>
                            <a href="blog-2.html">List View 01</a>
                          </li>
                          <li>
                            <a href="blog-3.html">List View 02</a>
                          </li>
                          <li>
                            <a href="blog-details.html">Blog Details</a>
                          </li>
                        </ul>
                      </li>
                      <li className="dropdown">
                        <a href="index.html">Pages</a>
                        <ul>
                          <li>
                            <a href="about.html">About Us</a>
                          </li>
                          <li>
                            <a href="team.html">Our Team</a>
                          </li>
                          <li>
                            <a href="faq.html">Faq’s</a>
                          </li>
                          <li>
                            <a href="comingsoon.html">Coming Soon</a>
                          </li>
                          <li>
                            <a href="error.html">404</a>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <a href="contact.html">Contact</a>
                      </li>
                    </ul>
                  </div>
                </nav>
              </div>
              <div className="menu-right-content">
                <div className="search-box">
                  <div className="search-box-outer search-toggler">
                    <img src={icon2} alt="" />
                    Search
                  </div>
                </div>
                <div className="language-box">
                  <h5>
                    <img src={icon3} alt="" />
                    Global:
                  </h5>
                  <div className="select-box">
                    <select className="selectmenu">
                      <option>Eng</option>
                      <option>Chines</option>
                      <option>Hindi</option>
                      <option>Turky</option>
                    </select>
                  </div>
                </div>
                <div className="btn-box">
                  <a href="index-3.html" className="theme-btn btn-one">
                    Start Consult
                  </a>
                </div>
                <div className="nav-btn nav-toggler navSidebar-button clearfix">
                  <img src={icon18} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <!--sticky Header--> */}
        <div className="sticky-header">
          <div className="outer-container">
            <div className="outer-box">
              <div className="menu-area">
                <figure className="logo-box">
                  <a href="index-2.html">
                    <img src={logo5} alt="" />
                  </a>
                </figure>
                <nav className="main-menu clearfix">
                  {/* <!--Keep This Empty / Menu will come through Javascript--> */}
                </nav>
              </div>
              <div className="menu-right-content">
                <div className="search-box">
                  <div className="search-box-outer search-toggler">
                    <img src={icon2} alt="" />
                    Search
                  </div>
                </div>
                <div className="language-box">
                  <h5>
                    <img src={icon3} alt="" />
                    Global:
                  </h5>
                  <div className="select-box">
                    <select className="selectmenu">
                      <option>Eng</option>
                      <option>Chines</option>
                      <option>Hindi</option>
                      <option>Turky</option>
                    </select>
                  </div>
                </div>
                <div className="btn-box">
                  <a href="index-3.html" className="theme-btn btn-one">
                    Start Consult
                  </a>
                </div>
                <div className="nav-btn nav-toggler navSidebar-button clearfix">
                  <img src={icon18} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
