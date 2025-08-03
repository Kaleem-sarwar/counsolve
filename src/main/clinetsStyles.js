import React from "react";
import client1 from "../assets/images/clients/clients-1.png";
import client2 from "../assets/images/clients/clients-2.png";
import client3 from "../assets/images/clients/clients-3.png";
import client4 from "../assets/images/clients/clients-4.png";
import client5 from "../assets/images/clients/clients-5.png";
import client6 from "../assets/images/clients/clients-6.png";
export default function ClinetsStyles() {
  return (
    <div>
      <section className="clients-style-three centred">
        <div className="outer-container">
          <ul className="clients-logo-list">
            <li>
              <figure className="clients-logo">
                <a href="index-3.html">
                  <img src={client1} alt="" />
                </a>
              </figure>
            </li>
            <li>
              <figure className="clients-logo">
                <a href="index-3.html">
                  <img src={client2} alt="" />
                </a>
              </figure>
            </li>
            <li>
              <figure className="clients-logo">
                <a href="index-3.html">
                  <img src={client3} alt="" />
                </a>
              </figure>
            </li>
            <li>
              <figure className="clients-logo">
                <a href="index-3.html">
                  <img src={client4} alt="" />
                </a>
              </figure>
            </li>
            <li>
              <figure className="clients-logo">
                <a href="index-3.html">
                  <img src={client5} alt="" />
                </a>
              </figure>
            </li>
            <li>
              <figure className="clients-logo">
                <a href="index-3.html">
                  <img src={client6} alt="" />
                </a>
              </figure>
            </li>
          </ul>
          <div className="more-text">
            <h5>
              2.6k Companies &amp; Individuals Trusted Us.{" "}
              <a href="index.html">
                <i className="flaticon-right-chevron"></i>View All Clients
              </a>
            </h5>
          </div>
        </div>
      </section>
    </div>
  );
}
