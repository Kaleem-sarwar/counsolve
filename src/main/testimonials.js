import testimonial2 from "../assets/images/resource/testimonial-2.jpg";
import testimonial3 from "../assets/images/resource/testimonial-3.png";
import testimonial4 from "../assets/images/resource/testimonial-4.png";
import testimonial5 from "../assets/images/resource/testimonial-5.png";
import testimonial6 from "../assets/images/resource/testimonial-6.png";
import testimonial7 from "../assets/images/resource/testimonial-7.png";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

const testimonials = [
  {
    img: testimonial2,
    name: "Nathan Felix",
    role: "Director - Naxly Info tech",
    text: "I have been financially advised by counsolve investment Planners since 2022. Very good experience. The sound financial advice they gave me helped me to achieve.",
    stars: 5,
  },
  {
    img: testimonial3,
    name: "Nora Penelope",
    role: "Manager - Intexture Interiors",
    text: "Pleasure of the moment, so blinded by desire, that they cannot foresee the pain and trouble that are bound to ensue.",
    stars: 4.5,
  },
  {
    img: testimonial4,
    name: "Nathan Felix",
    role: "Director - Naxly Info tech",
    text: "I have been financially advised by counsolve investment Planners since 2022. Very good experience. The sound financial advice they gave me helped me to achieve.",
    stars: 5,
  },
  {
    img: testimonial5,
    name: "Nora Penelope",
    role: "Manager - Intexture Interiors",
    text: "Pleasure of the moment, so blinded by desire, that they cannot foresee the pain and trouble that are bound to ensue.",
    stars: 4.5,
  },
  {
    img: testimonial6,
    name: "Nathan Felix",
    role: "Director - Naxly Info tech",
    text: "I have been financially advised by counsolve investment Planners since 2022. Very good experience. The sound financial advice they gave me helped me to achieve.",
    stars: 5,
  },
  {
    img: testimonial7,
    name: "Nora Penelope",
    role: "Manager - Intexture Interiors",
    text: "Pleasure of the moment, so blinded by desire, that they cannot foresee the pain and trouble that are bound to ensue.",
    stars: 4.5,
  },
];

function getStars(stars) {
  const fullStars = Math.floor(stars);
  const halfStar = stars % 1 !== 0;
  const starIcons = [];

  for (let i = 0; i < fullStars; i++) {
    starIcons.push(<i key={i} className="flaticon-star-1"></i>);
  }
  if (halfStar) {
    starIcons.push(<i key="half" className="flaticon-half-star"></i>);
  }
  return starIcons;
}

export default function Testimonials() {
  // Group testimonials in pairs
  const testimonialPairs = [];
  for (let i = 0; i < testimonials.length; i += 2) {
    testimonialPairs.push([testimonials[i], testimonials[i + 1]]);
  }

  return (
    <section className="testimonial-style-three sec-pad">
      <span className="big-text">feedback</span>
      <div className="auto-container">
        <div className="row clearfix">
          <div className="col-lg-6 col-md-12 image-column">
            <div className="image-box">
              <figure className="image">
                <img src={testimonial2} alt="" />
              </figure>
              <div className="text-box">
                <div className="icon-box">
                  <i className="flaticon-cartoon"></i>
                </div>
                <h5>
                  Avg.Rating <span>4.8/5</span>
                  <br />
                  Based on 2,500 Client <br />
                  Reviews.
                </h5>
              </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-12 content-column">
            <div className="content-box">
              <div className="sec-title">
                <span className="sub-title">Testimonials</span>
                <h2>Clients about our Service</h2>
              </div>

              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={30}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
              >
                {testimonialPairs.map((pair, idx) => (
                  <SwiperSlide key={idx}>
                    <div className="testimonial-slide">
                      {pair.map(
                        (t, i) =>
                          t && (
                            <div
                              key={i}
                              className="testimonial-block-two"
                              style={{ marginBottom: "30px" }}
                            >
                              <div className="inner-box">
                                <div className="thumb-box">
                                  <figure className="thumb">
                                    <img src={t.img} alt="" />
                                  </figure>
                                  <div className="icon-box">
                                    <i className="flaticon-quote"></i>
                                  </div>
                                </div>
                                <ul className="rating clearfix">
                                  {getStars(t.stars)}
                                </ul>
                                <p>{t.text}</p>
                                <h3>{t.name}</h3>
                                <h5>{t.role}</h5>
                              </div>
                            </div>
                          )
                      )}
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
