import React from "react";
import shape22 from "../assets/images/shape/shape-22.png";
import shape21 from "../assets/images/shape/shape-21.png";
import shape23 from "../assets/images/shape/shape-23.png";
import shape18 from "../assets/images/shape/shape-18.png";
import shape19 from "../assets/images/shape/shape-19.png";
import shape20 from "../assets/images/shape/shape-20.png";
import bannerImage1 from "../assets/images/banner/banner-img-1.jpg";
export default function Banner() {
  return (
    <div>
      <section className="banner-style-three">
        <div className="pattern-layer">
          <div
            className="pattern-2"
            style={{
              backgroundImage: `url(${shape22})`,
            }}
          ></div>
          <div
            className="pattern-1"
            style={{
              backgroundImage: `url(${shape21})`,
            }}
          ></div>
          <div
            className="pattern-3"
            style={{
              backgroundImage: `url(${shape23})`,
            }}
          ></div>
        </div>
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-6 col-md-12 col-sm-12 content-column">
              <div className="content-box">
                <h6>Welcome to Counsolve</h6>
                <h2>Investment advisory services</h2>
                <p>
                  The moment, so blinded by desire, that they cannot foresee and
                  trouble that are bound to ensue.{" "}
                </p>
                <div className="support-box">
                  <div
                    className="shape"
                    style={{
                      backgroundImage: `url(${shape18})`,
                    }}
                  ></div>
                  <div className="single-item">
                    <div className="icon-box">
                      <i className="flaticon-headphone"></i>
                    </div>
                    <h5>
                      Have <br />
                      Question?
                    </h5>
                  </div>
                  <div className="phone">
                    <h3>
                      <a href="tel:4188822333">(+41) 888.22.333</a> (or)
                    </h3>
                  </div>
                </div>
                <div className="btn-box">
                  <a href="contact.html" className="theme-btn btn-two">
                    Send Your Request
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12 image-column">
              <div className="image-box">
                <div className="shape">
                  <div
                    className="shape-1"
                    style={{
                      backgroundImage: `url(${shape19})`,
                    }}
                  ></div>
                  <div
                    className="shape-2"
                    style={{
                      backgroundImage: `url(${shape20})`,
                    }}
                  ></div>
                </div>
                <figure className="image">
                  <img src={bannerImage1} alt="" />
                </figure>
                <div className="growth-box">
                  <h5>Monthly Growth</h5>
                  <div className="progress-box">
                    <h5>$48,560,25</h5>
                    <div className="bar">
                      <div
                        className="bar-inner count-bar"
                        data-percent="60%"
                      ></div>
                      <div className="count-text">+18%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ul className="social-links clearfix">
          <li>
            <h5>Social Connect</h5>
          </li>
          <li>
            <a href="index.html">
              <i className="fa-brands fa-facebook"></i>
            </a>
          </li>
          <li>
            <a href="index.html">
              <i className="fa-brands fa-square-twitter"></i>
            </a>
          </li>
          <li>
            <a href="index.html">
              <i className="fa-solid fa-basketball"></i>
            </a>
          </li>
          <li>
            <a href="index.html">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
