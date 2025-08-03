import service1 from "../assets/images/service/service-1.jpg";
import service2 from "../assets/images/service/service-2.jpg";
import service3 from "../assets/images/service/service-3.jpg";
import service4 from "../assets/images/service/service-4.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

export default function ServiceStyles() {
  return (
    <section className="service-style-three">
      <div className="auto-container">
        <div className="sec-title centred light">
          <span className="sub-title">Solutions</span>
          <h2>Growing with Smart Ideas</h2>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={4}
          navigation
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true }}
        >
          <SwiperSlide className="service-block-two">
            <div className="inner-box">
              <h3>
                <a href="service-details.html">
                  Investmant <br />
                  Planning
                </a>
              </h3>
              <figure className="image-box">
                <img src={service1} alt="" />
              </figure>
            </div>
            <div className="link-box">
              <a href="service-details.html">
                <i className="flaticon-right-arrow-1"></i>
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="service-block-two">
            <div className="inner-box">
              <h3>
                <a href="service-details.html">
                  Portfolio <br />
                  Management
                </a>
              </h3>
              <figure className="image-box">
                <img src={service2} alt="" />
              </figure>
            </div>
            <div className="link-box">
              <a href="service-details.html">
                <i className="flaticon-right-arrow-1"></i>
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="service-block-two">
            <div className="inner-box">
              <h3>
                <a href="service-details.html">
                  Asset <br />
                  Selection
                </a>
              </h3>
              <figure className="image-box">
                <img src={service3} alt="" />
              </figure>
            </div>
            <div className="link-box">
              <a href="service-details.html">
                <i className="flaticon-right-arrow-1"></i>
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="service-block-two">
            <div className="inner-box">
              <h3>
                <a href="service-details.html">
                  Risk <br />
                  Management
                </a>
              </h3>
              <figure className="image-box">
                <img src={service4} alt="" />
              </figure>
            </div>
            <div className="link-box">
              <a href="service-details.html">
                <i className="flaticon-right-arrow-1"></i>
              </a>
            </div>
          </SwiperSlide>
          <SwiperSlide className="service-block-two">
            <div className="inner-box">
              <h3>
                <a href="service-details.html">
                  Portfolio <br />
                  Management
                </a>
              </h3>
              <figure className="image-box">
                <img src={service1} alt="" />
              </figure>
            </div>
            <div className="link-box">
              <a href="service-details.html">
                <i className="flaticon-right-arrow-1"></i>
              </a>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}
