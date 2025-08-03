import React from "react";
import news4 from "../assets/images/news/news-4.jpg";
import news5 from "../assets/images/news/news-5.jpg";
export default function NewStyle() {
  return (
    <div>
      <section className="news-style-three sec-pad">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-4 col-md-12 col-sm-12 title-column">
              <div className="sec-title">
                <span className="sub-title">Blog Post</span>
                <h2>Recent from our News Room</h2>
                <p>
                  It is a long established fact that a reader will be distracted
                  by the readable.
                </p>
                <a href="blog-2.html" className="theme-btn btn-two">
                  Read All Post
                </a>
              </div>
            </div>
            <div className="col-lg-8 col-md-12 col-sm-12 content-column">
              <div className="content-inner">
                <div className="news-block-two">
                  <div className="inner-box">
                    <div className="image-box">
                      <figure className="image">
                        <a href="blog-details.html">
                          <img src={news4} alt="" />
                        </a>
                      </figure>
                      <h6>Investment</h6>
                    </div>
                    <div className="content-box">
                      <ul className="post-info clearfix">
                        <li>
                          <span>On</span> Mar 14, 2023
                        </li>
                        <li>
                          <span>By</span>{" "}
                          <a href="blog-details.html">Justin Langer</a>
                        </li>
                      </ul>
                      <h3>
                        <a href="blog-details.html">
                          Revisiting Your Investment & Distribution Goals
                        </a>
                      </h3>
                      <p>
                        Power choice untrammelled when nothing prevent to do
                        what we like best.
                      </p>
                      <div className="link">
                        <a href="blog-details.html">
                          <span>Explore More</span>
                        </a>
                      </div>
                      <div className="share-box">
                        <a href="blog-details.html">
                          <i className="flaticon-share"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="news-block-two">
                  <div className="inner-box">
                    <div className="image-box">
                      <figure className="image">
                        <a href="blog-details.html">
                          <img src={news5} alt="" />
                        </a>
                      </figure>
                      <h6>Business</h6>
                    </div>
                    <div className="content-box">
                      <ul className="post-info clearfix">
                        <li>
                          <span>On</span> Feb 26, 2023
                        </li>
                        <li>
                          <span>By</span>{" "}
                          <a href="blog-details.html">Colmin Neil</a>
                        </li>
                      </ul>
                      <h3>
                        <a href="blog-details.html">
                          Dimensional Fund Advisors Interview with Director
                        </a>
                      </h3>
                      <p>
                        Able to do what we like best, every pleasure is to be
                        welcomed and every pain avoided.
                      </p>
                      <div className="link">
                        <a href="blog-details.html">
                          <span>Explore More</span>
                        </a>
                      </div>
                      <div className="share-box">
                        <a href="blog-details.html">
                          <i className="flaticon-share"></i>
                        </a>
                      </div>
                    </div>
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
