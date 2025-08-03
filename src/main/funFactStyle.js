import icon21 from "../assets/images/icons/icon-21.png";
import icon22 from "../assets/images/icons/icon-22.png";
import icon23 from "../assets/images/icons/icon-23.png";
export default function FunFactStyle() {
  return (
    <div>
      <section className="funfact-style-two">
        <div className="auto-container">
          <div className="title-box">
            <h6>Numbers&nbsp;speak&nbsp;for&nbsp;themselves</h6>
            <div className="line"></div>
          </div>
          <div className="row clearfix">
            <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
              <div className="funfact-block-two">
                <div className="inner-box">
                  <div className="icon-box">
                    <img src={icon21} alt="" />
                  </div>
                  <div className="count-outer count-box counted">
                    <span
                      className="count-text"
                      data-speed="1500"
                      data-stop="840"
                    >
                      840
                    </span>
                    <span className="text">Billion</span>
                  </div>
                  <p>Client assets under advisement.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
              <div className="funfact-block-two">
                <div className="inner-box">
                  <div className="icon-box">
                    <img src={icon22} alt="" />
                  </div>
                  <div className="count-outer count-box counted">
                    <span
                      className="count-text"
                      data-speed="1500"
                      data-stop="93"
                    >
                      93
                    </span>
                    <span className="text">Locations</span>
                  </div>
                  <p>Service with professional firm</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
              <div className="funfact-block-two">
                <div className="inner-box">
                  <div className="icon-box">
                    <img src={icon23} alt="" />
                  </div>
                  <div className="count-outer count-box counted">
                    <span
                      className="count-text"
                      data-speed="1500"
                      data-stop="840"
                    >
                      40+
                    </span>
                    <span className="text">Years</span>
                  </div>
                  <p>Experience in consulting fileld</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
