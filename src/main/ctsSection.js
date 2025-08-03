import React from "react";
import shape25 from "../assets/images/shape/shape-25.png";
import cta1 from "../assets/images/resource/cart-1.jpg";
import cta2 from "../assets/images/resource/cart-1.jpg";
import cart1 from "../assets/images/resource/cart-1.jpg";
export default function CtsSection() {
  return (
    <div>
      <section className="cta-section">
        <div className="outer-container">
          <div
            className="pattern-layer"
            style={{ backgroundImage: `url(${shape25})` }}
          ></div>
          <div className="image-box-one">
            <figure className="image">
              <img src={{ cta1 }} alt="" />
            </figure>
            <div className="phone">
              <h4>
                Call: <a href="tel:41888765432">(+41) 888.76.5432</a>
              </h4>
            </div>
          </div>
          <div className="image-box-two">
            <figure className="image">
              <img src={{ cta2 }} alt="" />
            </figure>
            <div className="text-box">
              <h6>
                Do you Have <br />
                any idea to Join <br />
                With Us
              </h6>
            </div>
          </div>
          <div className="auto-container">
            <div className="row clearfix">
              <div className="col-lg-8 col-md-12 col-sm-12 offset-lg-2 content-column">
                <div className="content-box">
                  <h2>
                    Believe us when <br />
                    it comes to investment
                  </h2>
                  <div className="inner-box">
                    <figure className="image-box">
                      <img src={cart1} alt="" />
                    </figure>
                    <p>
                      The moment, so blinded by desire, that they cannot foresee
                      and trouble that are bound to ensue.
                    </p>
                    <a href="index-3.html" className="theme-btn btn-two">
                      Send Request
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
