// import React, { useState } from 'react'
// import { Addnote } from "../component/Addnote";
// import { Singup } from './Singup';
// export const Navbar = () => {

//   const [show, setShow] = useState(false);
//   const data = { "id": "", "title": "", "desc": "" }
//   const handleClose = () => setShow(false);
//   const handleShow = () => setShow(true);

//   const [show2, setShow2] = useState(false);
//   const handleClose2 = () => setShow2(false);
//   const handleShow2 = () => setShow2(true);
//   const handleLogout = () => {
//     sessionStorage.removeItem('email');
//     window.location.reload();
//   }

//   return (
//     <>

//       <ul className="nav nav-pills p-3 bg-white mb-3 rounded-pill align-items-center">
//         <li className="nav-item">
//           <a
//             href="/"
//             className="nav-link rounded-pill note-link d-flex align-items-center px-2 px-md-3 mr-0 mr-md-2 active"
//             id="all-category"
//           >
//             <i className="icon-layers m-1" />
//             <span className="d-none d-md-block">All Notes</span>
//           </a>
//         </li>
//         <li className="nav-item">
//           <a
//             href="/"
//             className="nav-link rounded-pill note-link d-flex align-items-center px-2 px-md-3 mr-0 mr-md-2"
//             id="note-business"
//           >
//             <i className="icon-briefcase m-1" />
//             <span className="d-none d-md-block">Business</span>
//           </a>
//         </li>
//         <li className="nav-item">
//           <a
//             href="/"
//             className="nav-link rounded-pill note-link d-flex align-items-center px-2 px-md-3 mr-0 mr-md-2"
//             id="note-social"
//           >
//             <i className="icon-share-alt m-1" />
//             <span className="d-none d-md-block">Social</span>
//           </a>
//         </li>
//         <li className="nav-item">
//           <a
//             href="/"
//             className="nav-link rounded-pill note-link d-flex align-items-center px-2 px-md-3 mr-0 mr-md-2"
//             id="note-important"
//           >
//             <i className="icon-tag m-1" />
//             <span className="d-none d-md-block">Important</span>
//           </a>
//         </li>
//           {sessionStorage.getItem("email") ? 
//         <li className="nav-item ml-auto">
//           <a
//             className="nav-link btn-primary rounded-pill d-flex align-items-center px-3"
//             id="add-notes"
//             onClick={handleShow}
//           >
//             <i className="icon-note m-1" />
//             <span className="d-none d-md-block font-14" >Add Notes</span>
//           </a> </li> : <a>
//           </a>}
       
//         {!sessionStorage.getItem("email") ?
//           <li className="nav-item mr-auto">
//             <a
//               className="nav-link btn-primary rounded-pill d-flex align-items-center px-3"
//               id="add-notes"
//               onClick={handleShow2}
//             >
//               <i className="fas fa-sign-in m-1" />
//               <span className="d-none d-md-block font-14" >Login</span>
//             </a>
//           </li>
//             :
//             <li className="nav-item mr-auto">
//             <a
//               className="nav-link btn-primary rounded-pill d-flex align-items-center px-3"
//               id="add-notes"
//               onClick={handleLogout}
//             >
//               <i className="fas fa-sign-in m-1" />
//               <span className="d-none d-md-block font-14" >logut</span>
//             </a>
//           </li>}
//   </ul>
//       {show && <Addnote handleClose={handleClose} show={show} data={data} edit={false} />}
//       {show2 && <Singup handleClose2={handleClose2} show2={show2} />}

//     </>
//   )
// }

import React, { useState } from "react";
import { Addnote } from "../component/Addnote";
import { Singup } from "./Singup";
// import logo from "../assets/logo.png"; // Optional logo

export const Navbar = () => {
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const handleLogout = () => {
    sessionStorage.removeItem("email");
    window.location.reload();
  };

  const data = { id: "", title: "", desc: "" };

  return (
    <>
      {/* Top Navbar - Full Width */}
      <nav
        className="navbar navbar-expand-lg navbar-light shadow-sm my-3"
        style={{ backgroundColor: "#f8f9fa", width: "100%", paddingLeft: 0, paddingRight: 0 }}
      >
        <div className="d-flex justify-content-between align-items-center w-100 px-3">
          <div className="d-flex align-items-center">
            {/* <img src={logo} alt="App Logo" style={{ width: "40px", marginRight: "10px" }} /> */}
            <span className="navbar-brand mb-0 h1">📚 NotesApp</span>
          </div>

          <div className="d-flex">
            {!sessionStorage.getItem("email") ? (
              <button
                className="btn btn-primary rounded-pill px-3"
                onClick={handleShow2}
              >
                <i className="fas fa-sign-in-alt me-2" />
                Login
              </button>
            ) : (
              <button
                className="btn btn-danger rounded-pill px-3"
                onClick={handleLogout}
              >
                <i className="fas fa-sign-out-alt me-2" />
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Second Navbar for Actions */}
      <div className="bg-light py-2 shadow-sm mb-4" >
        <div className="container d-flex flex-wrap justify-content-start align-items-center">
          <button className="btn btn-outline-primary me-2 mb-2 mb-md-0 " >
            All Notes
          </button>

          <button
            className="btn btn-primary me-2 mb-2 mb-md-0 ms-10"   style={{ marginLeft: "50px" }}
            onClick={() => {
              if (sessionStorage.getItem("email")) {  
                handleShow(); // logged in → open Addnote modal
              } else {
                handleShow2(); // not logged in → open Login/Signup modal
              }
            }}
          >
            Add Notes
          </button>
        </div>
      </div>

      {/* Modals */}
      {show && <Addnote handleClose={handleClose} show={show} data={data} edit={false} />}
      {show2 && <Singup handleClose2={handleClose2} show2={show2} />}
    </>
  );
};
