// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Button from 'react-bootstrap/Button';
// import Modal from 'react-bootstrap/Modal';
// import { Addnote } from "../component/Addnote";

// export const Card = ({ id, title, desc , date}) => {
//   const navigate = useNavigate();

//   const [show, setShow] = useState(false);
//   const handleClose = () => setShow(false);
//   const handleShow = () => setShow(true);
//   const [title2, setTitle2] = useState(title);
//   const [description, setDescription] = useState(desc);
//   const data={"id":id,"title":title,"desc":desc}
  




//   const handleDelete = async () => {
//     const res = await fetch(`http://localhost:9090/api/notes/${id}`, {
//       method: "DELETE",
//     });
//     const data = await res.json();
//     console.log(data);
//     window.location.reload();
//   };

//   return (
//     <>
//       <div className="col-md-4 single-note-item all-category" style={{}}>
//         <div className="card card-body">
//           <span className="side-stick" />
//           <h5
//             className="note-title text-truncate w-75 mb-0"
//             data-noteheading="Book a Ticket for Movie"
//           >
//             {title}
//             {/* <i className="point fa fa-circle ml-1 font-10" /> */}
//           </h5>
//           <p className="note-date font-12 text-muted">{date}</p>
//           <div className="note-content">
//             <p
//               className="note-inner-content text-muted"
//               data-notecontent="Blandit tempus porttitor aasfs. Integer posuere erat a ante venenatis."
//             >
//               {desc}
//             </p>
//           </div>
//           <div className="d-flex align-items-center">
//             <span className="m-1">
//               <i className="fa fa-star favourite-note" />
//             </span>
//             <span className="m-1" onClick={handleDelete}>
//               <i className="fa fa-trash remove-note" />
//             </span>
//             <span className="m-2" onClick={handleShow}>
//               <i className="fa-solid fa-pen-to-square"></i>
//             </span>
//           </div>
//         </div>
//       </div>

//       {show && <Addnote handleClose={handleClose} show={show} data={data} edit={true} />}


//       {/* <Modal show={show} onHide={handleClose}>
//         <Modal.Header closeButton>
//           <Modal.Title>Add Note</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <form id="addnotesmodalTitle">
//             <div className="row">
//               <div className="col-md-12 mb-3">
//                 <div className="note-title">
//                   <label>Note Title</label>
//                   <input
//                     type="text"
//                     id="note-has-title"
//                     className="form-control"
//                     minLength={25}
//                     onChange={(e) => setTitle2(e.target.value)}
//                     value={title2}
//                     placeholder="Title"
//                   />
//                 </div>
//               </div>
//               <div className="col-md-12">
//                 <div className="note-description">
//                   <label>Note Description</label>
//                   <textarea
//                     id="note-has-description"
//                     className="form-control"
//                     value={description}
//                     onChange={(e) => setDescription(e.target.value)}
//                     minLength={60}
//                     placeholder="Description"
//                     rows={3}
//                   />
//                 </div>
//               </div>
//             </div>
//           </form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Close
//           </Button>
//           <Button variant="primary" onClick={handleUpdate}>
//             Save Changes
//           </Button>
//         </Modal.Footer>
//       </Modal> */}
//     </>
//   );
// };




import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Addnote } from "../component/Addnote";

export const Card = ({ id, title, desc, date }) => {
  const navigate = useNavigate();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const data = { id, title, desc };

  const handleDelete = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/notes/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      console.log(data);
      window.location.reload();
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  // Extract only date and time from ISO string
  const formattedDate = new Date(date).toISOString().split("T")[0]; // YYYY-MM-DD
  const formattedTime = new Date(date).toISOString().split("T")[1].split(".")[0]; // HH:MM:SS

  return (
    <>
      <div className="col-lg-4 col-md-6 col-sm-12 mb-4">
        <div
          style={{
            backgroundColor: "#edeaeaff",
            border: "1px solid #e0e0e0",
            borderRadius: "12px",
            padding: "20px",
            minHeight: "300px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            transition: "transform 0.2s ease-in-out",
          }}
        >
          {/* Title */}
          <h5 style={{ marginBottom: "10px", color: "#333" }}>{title}</h5>

          {/* Date & Time */}
          <p style={{ fontSize: "14px", color: "#777", marginBottom: "15px" }}>
            {formattedDate} | {formattedTime}
          </p>

          {/* Content */}
          <div style={{ flexGrow: 1 }}>
            <p style={{ fontSize: "15px", color: "#555" }}>{desc}</p>
          </div>

          {/* Actions */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "10px",
              marginTop: "15px",
            }}
          >
            <button
              onClick={handleShow}
              style={{
                backgroundColor: "#bcbec0ff",
                border: "none",
                color: "white",
                padding: "6px 12px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              ✏️ Edit
            </button>
            <button
              onClick={handleDelete}
              style={{
                backgroundColor: "#aaa0a1ff",
                border: "none",
                color: "white",
                padding: "6px  12px",
                marginBottom:0,
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>

      {show && (
        <Addnote
          handleClose={handleClose}
          show={show}
          data={data}
          edit={true}
        />
      )}
    </>
  );
};
