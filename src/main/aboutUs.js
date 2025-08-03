import about2 from "../assets/images/resource/about-2.jpg";
import about3 from "../assets/images/resource/about-3.jpg";
import shape24 from "../assets/images/shape/shape-24.png";
export default function AboutUs() {
  return (
    <div>
      <section className="about-style-three sec-pad">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-7 col-md-12 col-sm-12 image-column">
              <div className="image-box">
                <div
                  className="image-shape"
                  style={{ backgroundImage: `url(${shape24})` }}
                ></div>
                <figure className="image image-1">
                  <img src={about2} alt="" />
                </figure>
                <figure className="image image-2">
                  <img src={about3} alt="" />
                </figure>
                <div className="image-content">
                  <h6>Feb’2023</h6>
                  <div className="icon-box">
                    <i className="flaticon-diagonal-arrow"></i>
                  </div>
                  <h2>
                    6.5<span>Million</span>
                  </h2>
                  <p>Customers Benefits</p>
                </div>
              </div>
            </div>
            <div className="col-lg-5 col-md-12 col-sm-12 content-column">
              <div className="content-box">
                <div className="sec-title">
                  <span className="sub-title">About Us</span>
                  <h2>Experts in Providing Investment Consulting</h2>
                </div>
                <div className="text-box">
                  <p>
                    Perfectly simple & easy to distinguish. In a free hour all,
                    when our power of choice is untrammelled & when nothing
                    prevents our being able to what we like best, every pleasure
                    is to be welcomed & every pain avoided but in certain have
                    to repudiated all annoyances accepted.
                  </p>
                </div>
                <div className="single-item-carousel owl-carousel owl-dots-none">
                  <div className="inner-box">
                    <div className="icon-box">
                      <div className="icon">
                        <i className="flaticon-knowledge"></i>
                      </div>
                      <span className="count-text">01</span>
                    </div>
                    <h3>Extensive Knowledge</h3>
                    <p>
                      Foresee the pain trouble all that rationally encounter
                      undertakes.
                    </p>
                  </div>
                  <div className="inner-box">
                    <div className="icon-box">
                      <div className="icon">
                        <i className="flaticon-knowledge"></i>
                      </div>
                      <span className="count-text">02</span>
                    </div>
                    <h3>Extensive Knowledge</h3>
                    <p>
                      Foresee the pain trouble all that rationally encounter
                      undertakes.
                    </p>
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
