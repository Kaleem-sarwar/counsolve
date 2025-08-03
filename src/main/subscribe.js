import shape17 from "../assets/images/shape/shape-17.png";
import shape29 from "../assets/images/shape/shape-29.png";
export default function Subscribe() {
  return (
    <div style={{ overflowX: "hidden", overflowY: "auto" }}>
      <section className="subscribe-section alternat-2">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-12 col-md-12 col-sm-12 content-column">
              <div className="content-box">
                <div
                  className="shape-2"
                  style={{ backgroundImage: `url(${shape29})` }}
                  //style="background-image: url(assets/images/shape/shape-29.png);"
                ></div>
                <div className="icon-box">
                  <i className="flaticon-newsletter"></i>
                </div>
                <span className="big-text">Newsletter</span>
                <div className="row align-items-center">
                  <div className="col-lg-6 col-md-6 col-sm-12 text-column">
                    <div className="text-box">
                      <div
                        className="shape"
                        style={{ backgroundImage: `url(${shape17})` }}
                        //  style="background-image: url(assets/images/shape/shape-17.png);"
                      ></div>
                      <h2>Subscribe Us</h2>
                      <p>Subscribe us to receive market updates.</p>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-12 form-column">
                    <div className="form-inner">
                      <form method="post" action="contact.html">
                        <div className="form-group">
                          <input
                            type="email"
                            name="email"
                            placeholder="Email Address..."
                            required=""
                          />
                          <button type="submit">
                            <i className="flaticon-send"></i>
                          </button>
                        </div>
                      </form>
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
// import React from "react";
// import shape17 from "../assets/images/shape/shape-17.png";
// import shape29 from "../assets/images/shape/shape-29.png";

// export default function Subscribe() {
//   return (
//     <section className="subscribe-section alternat-2" style={{ overflow: "hidden" }}>
//       <div className="auto-container">
//         <div className="row">
//           <div className="col-12">
//             <div className="content-box position-relative p-4">
//               {/* Background shape */}
//               <div
//                 className="shape-2 position-absolute top-0 end-0"
//                 style={{
//                   backgroundImage: `url(${shape29})`,
//                   backgroundRepeat: "no-repeat",
//                   backgroundSize: "contain",
//                   width: "100px",
//                   height: "100px",
//                 }}
//               ></div>

//               <div className="icon-box mb-3">
//                 <i className="flaticon-newsletter"></i>
//               </div>

//               <span className="big-text d-block fw-bold mb-3">Newsletter</span>

//               <div className="row align-items-center">
//                 <div className="col-md-6 mb-4 mb-md-0">
//                   <div className="text-box position-relative">
//                     <div
//                       className="shape position-absolute top-0 start-0"
//                       style={{
//                         backgroundImage: `url(${shape17})`,
//                         backgroundRepeat: "no-repeat",
//                         backgroundSize: "contain",
//                         width: "100px",
//                         height: "100px",
//                       }}
//                     ></div>
//                     <h2 className="mb-2">Subscribe Us</h2>
//                     <p>Subscribe us to receive market updates.</p>
//                   </div>
//                 </div>

//                 <div className="col-md-6">
//                   <form method="post" action="contact.html">
//                     <div className="form-group d-flex">
//                       <input
//                         type="email"
//                         name="email"
//                         className="form-control me-2"
//                         placeholder="Email Address..."
//                         required
//                       />
//                       <button type="submit" className="btn btn-primary">
//                         <i className="flaticon-send"></i>
//                       </button>
//                     </div>
//                   </form>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
