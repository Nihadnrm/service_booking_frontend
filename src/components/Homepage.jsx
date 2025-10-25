import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import { addserviceapi, getserviceapi, deleteserviceapi, updateserviceapi } from "../services/AllApi";

function Homepage() {
  const [show, setShow] = useState(false);
  const [getdata, setgetdata] = useState({ customerName: "", email: "", service: "", bookingDate: "", status: "Pending", amount: "" });
  const [updata, setupdata] = useState({ customerName: "", email: "", service: "", bookingDate: "", status: "Pending", amount: "" });
  const [data, setdata] = useState([]);
  const [one, setone] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    handleGetservice();
  }, []);

  const handleShow = (item) => {
    setShow(true);
    setone(item);
    setupdata({ ...item });
  };
  const handleClose = () => setShow(false);

  const handleAddservice = async () => {
    const response = await addserviceapi(getdata);
    if (response.status === 200) {
      alert("Customer added successfully");
      setgetdata({ customerName: "", email: "", service: "", bookingDate: "", status: "Pending", amount: "" });
      handleGetservice();
    } else {
      alert("Something went wrong");
    }
  };

  const handleGetservice = async () => {
    const response = await getserviceapi();
    if (response.status === 200) setdata(response.data);
  };

  const handleDelete = async (id) => {
    const response = await deleteserviceapi(id);
    if (response.status === 200){
       handleGetservice();
       alert("Customer deleted successfully");
    } else {
      alert("Something went wrong");
    } 
  };

  const handleUpdate = async (id) => {
    const response = await updateserviceapi(id, updata);
    if (response.status === 200) {
      handleClose();
      handleGetservice();
      alert("Customer updated successfully");
    } else {
      alert("Something went wrong")
    }
  };

  //search

  const filteredData = data.filter(
    (item) =>
      item.customerName.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.service.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Service Booking System</h2>

      <div className="card p-3 mb-4 shadow">
        <h5>Add Task</h5>
        <form className="row g-2">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Customer Name"
              value={getdata.customerName}
              onChange={(e) => setgetdata({ ...getdata, customerName: e.target.value })}
            />
          </div>
          <div className="col-md-4">
            <input
              type="email"
              className="form-control"
              placeholder="Customer Email"
              value={getdata.email}
              onChange={(e) => setgetdata({ ...getdata, email: e.target.value })}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Service Type"
              value={getdata.service}
              onChange={(e) => setgetdata({ ...getdata, service: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input
              type="date"
              className="form-control"
              value={getdata.bookingDate}
              onChange={(e) => setgetdata({ ...getdata, bookingDate: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <select className="form-control" value={getdata.status} onChange={(e) => setgetdata({ ...getdata, status: e.target.value })}>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div className="col-md-3">
            <input
              type="number"
              className="form-control"
              placeholder="Amount"
              value={getdata.amount}
              onChange={(e) => setgetdata({ ...getdata, amount: e.target.value })}
            />
          </div>
          <div className="col-md-3 d-grid">
            <button type="button" className="btn btn-success w-100" onClick={handleAddservice}>
              Add Task
            </button>
          </div>
        </form>
      </div>

     {/* search */}
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search by name, email, or service"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card p-3 shadow table-responsive">
        <h5>Task List</h5>
        <table className="table table-striped mt-3 align-middle">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Service Type</th>
              <th>Booking Date</th>
              <th>Status</th>
              <th>Amount</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item._id}>
                  <td>{item._id}</td>
                  <td>{item.customerName}</td>
                  <td>{item.email}</td>
                  <td>{item.service}</td>
                  <td>{new Date(item.bookingDate).toLocaleDateString()}</td>
                  <td>{item.status}</td>
                  <td>{item.amount}</td>
                  <td className="text-center">
                    <Button size="sm" className="me-2" onClick={() => handleShow(item)}>
                      Update
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => handleDelete(item._id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center">
                  No tasks found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/*  Modal */}
      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
        <Modal.Header closeButton>
          <Modal.Title>Update Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <FloatingLabel controlId="name" label="Customer Name" className="mb-3">
            <Form.Control
              type="text"
              value={updata.customerName}
              onChange={(e) => setupdata({ ...updata, customerName: e.target.value })}
            />
          </FloatingLabel>
          <FloatingLabel controlId="email" label="Customer Email" className="mb-3">
            <Form.Control
              type="email"
              value={updata.email}
              onChange={(e) => setupdata({ ...updata, email: e.target.value })}
            />
          </FloatingLabel>
          <FloatingLabel controlId="service" label="Service Type" className="mb-3">
            <Form.Control
              type="text"
              value={updata.service}
              onChange={(e) => setupdata({ ...updata, service: e.target.value })}
            />
          </FloatingLabel>
          <FloatingLabel controlId="date" label="Booking Date" className="mb-3">
            <Form.Control
              type="date"
              value={updata.bookingDate.split("T")[0]} // Proper date formatting
              onChange={(e) => setupdata({ ...updata, bookingDate: e.target.value })}
            />
          </FloatingLabel>
          <FloatingLabel controlId="status" label="Status" className="mb-3">
            <Form.Select value={updata.status} onChange={(e) => setupdata({ ...updata, status: e.target.value })}>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </Form.Select>
          </FloatingLabel>
          <FloatingLabel controlId="amount" label="Amount">
            <Form.Control
              type="number"
              value={updata.amount}
              onChange={(e) => setupdata({ ...updata, amount: e.target.value })}
            />
          </FloatingLabel>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleUpdate(one._id)}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Homepage;
