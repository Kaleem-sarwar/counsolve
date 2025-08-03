import React from "react";
import team1 from "../assets/images/team/team-1.jpg";
import team2 from "../assets/images/team/team-2.jpg";
import team3 from "../assets/images/team/team-3.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";

export default function Team() {
  return (
    <div>
      <section className="team-section sec-pad">
        <div className="auto-container">
          <div className="sec-title">
            <span className="sub-title">Leadership</span>
            <h2>Team Behind Company</h2>
          </div>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={3}
            navigation
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
          >
            <div className="three-item-carousel owl-carousel owl-theme">
              <div className="team-block-one">
                <div className="inner-box">
                  <figure className="image-box">
                    <img src={team1} alt="" />
                  </figure>
                  <div className="lower-content">
                    <div className="share-box">
                      <div className="share-icon">
                        <i className="flaticon-share"></i>
                      </div>
                      <ul className="social-links clearfix">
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
                            <i className="fa-brands fa-instagram-square"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                    <h3>
                      <a href="index-3.html">Bertram Irvin</a>
                    </h3>
                    <p>
                      He is Chairman and Chief Executive Officer of Counsolve.{" "}
                      <a href="index-3.html">Read...</a>
                    </p>
                  </div>
                </div>
              </div>

              <SwiperSlide className="team-block-one">
                <div className="inner-box">
                  <figure className="image-box">
                    <img src={team2} alt="" />
                  </figure>
                  <div className="lower-content">
                    <div className="share-box">
                      <div className="share-icon">
                        <i className="flaticon-share"></i>
                      </div>
                      <ul className="social-links clearfix">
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
                            <i className="fa-brands fa-instagram-square"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                    <h3>
                      <a href="index-3.html">Marian Lenora</a>
                    </h3>
                    <p>
                      She is Chief Investment Officer of ETF in Counsolve from
                      2021. <a href="index-3.html">Read...</a>
                    </p>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="team-block-one">
                <div className="inner-box">
                  <figure className="image-box">
                    <img src={team3} alt="" />
                  </figure>
                  <div className="lower-content">
                    <div className="share-box">
                      <div className="share-icon">
                        <i className="flaticon-share"></i>
                      </div>
                      <ul className="social-links clearfix">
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
                            <i className="fa-brands fa-instagram-square"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                    <h3>
                      <a href="index-3.html">Herman Gordon</a>
                    </h3>
                    <p>
                      He is Senior Retirement Plan Consultant of Counsolve.{" "}
                      <a href="index-3.html">Read...</a>
                    </p>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="team-block-one">
                <div className="inner-box">
                  <figure className="image-box">
                    <img src={team1} alt="" />
                  </figure>
                  <div className="lower-content">
                    <div className="share-box">
                      <div className="share-icon">
                        <i className="flaticon-share"></i>
                      </div>
                      <ul className="social-links clearfix">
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
                            <i className="fa-brands fa-instagram-square"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                    <h3>
                      <a href="index-3.html">Bertram Irvin</a>
                    </h3>
                    <p>
                      He is Chairman and Chief Executive Officer of Counsolve.{" "}
                      <a href="index-3.html">Read...</a>
                    </p>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="team-block-one">
                <div className="inner-box">
                  <figure className="image-box">
                    <img src={team2} alt="" />
                  </figure>
                  <div className="lower-content">
                    <div className="share-box">
                      <div className="share-icon">
                        <i className="flaticon-share"></i>
                      </div>
                      <ul className="social-links clearfix">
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
                            <i className="fa-brands fa-instagram-square"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                    <h3>
                      <a href="index-3.html">Marian Lenora</a>
                    </h3>
                    <p>
                      She is Chief Investment Officer of ETF in Counsolve from
                      2021. <a href="index-3.html">Read...</a>
                    </p>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="team-block-one">
                <div className="inner-box">
                  <figure className="image-box">
                    <img src={team3} alt="" />
                  </figure>
                  <div className="lower-content">
                    <div className="share-box">
                      <div className="share-icon">
                        <i className="flaticon-share"></i>
                      </div>
                      <ul className="social-links clearfix">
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
                            <i className="fa-brands fa-instagram-square"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                    <h3>
                      <a href="index-3.html">Herman Gordon</a>
                    </h3>
                    <p>
                      He is Senior Retirement Plan Consultant of Counsolve.{" "}
                      <a href="index-3.html">Read...</a>
                    </p>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="team-block-one">
                <div className="inner-box">
                  <figure className="image-box">
                    <img src={team1} alt="" />
                  </figure>
                  <div className="lower-content">
                    <div className="share-box">
                      <div className="share-icon">
                        <i className="flaticon-share"></i>
                      </div>
                      <ul className="social-links clearfix">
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
                            <i className="fa-brands fa-instagram-square"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                    <h3>
                      <a href="index-3.html">Bertram Irvin</a>
                    </h3>
                    <p>
                      He is Chairman and Chief Executive Officer of Counsolve.{" "}
                      <a href="index-3.html">Read...</a>
                    </p>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="team-block-one">
                <div className="inner-box">
                  <figure className="image-box">
                    <img src={team2} alt="" />
                  </figure>
                  <div className="lower-content">
                    <div className="share-box">
                      <div className="share-icon">
                        <i className="flaticon-share"></i>
                      </div>
                      <ul className="social-links clearfix">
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
                            <i className="fa-brands fa-instagram-square"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                    <h3>
                      <a href="index-3.html">Marian Lenora</a>
                    </h3>
                    <p>
                      She is Chief Investment Officer of ETF in Counsolve from
                      2021. <a href="index-3.html">Read...</a>
                    </p>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide className="team-block-one">
                <div className="inner-box">
                  <figure className="image-box">
                    <img src={team3} alt="" />
                  </figure>
                  <div className="lower-content">
                    <div className="share-box">
                      <div className="share-icon">
                        <i className="flaticon-share"></i>
                      </div>
                      <ul className="social-links clearfix">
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
                            <i className="fa-brands fa-instagram-square"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                    <h3>
                      <a href="index-3.html">Herman Gordon</a>
                    </h3>
                    <p>
                      He is Senior Retirement Plan Consultant of Counsolve.{" "}
                      <a href="index-3.html">Read...</a>
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            </div>
          </Swiper>
          <div className="more-text centred">
            <h5>
              <a href="team.html">
                View All Members<i className="flaticon-right-chevron"></i>
              </a>
            </h5>
          </div>
        </div>
      </section>
    </div>
  );
}
