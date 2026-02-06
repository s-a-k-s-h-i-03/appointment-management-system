import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Stack,
  TextField,
} from "@mui/material";

export default function AppointmentTable() {
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({ name: "", date: "", time: "" });
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({ name: "", date: "", time: "" });

  // Handle input change (form)
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle input change (edit mode)
  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  // Add new appointment
  const handleAdd = () => {
    if (formData.name && formData.date && formData.time) {
      setAppointments([...appointments, formData]);
      setFormData({ name: "", date: "", time: "" });
    }
  };

  // Delete appointment
  const handleDelete = (index) => {
    const updated = [...appointments];
    updated.splice(index, 1);
    setAppointments(updated);
  };

  // Start editing
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditData(appointments[index]);
  };

  // Save edit
  const handleSave = (index) => {
    const updated = [...appointments];
    updated[index] = editData;
    setAppointments(updated);
    setEditIndex(null);
  };

  // Cancel edit
  const handleCancel = () => {
    setEditIndex(null);
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "auto" }}>
      {/* Form Section */}
      <div
        style={{
          padding: "20px",
          background: "linear-gradient(to right, #6dd5ed, #2193b0)",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <h3 style={{ marginBottom: "15px" }}>Add Appointment</h3>
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          fullWidth
          margin="normal"
          variant="outlined"
        />
        <TextField
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          fullWidth
          margin="normal"
          variant="outlined"
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          fullWidth
          margin="normal"
          variant="outlined"
          InputLabelProps={{ shrink: true }}
        />

        <Button
          onClick={handleAdd}
          variant="contained"
          fullWidth
          style={{ marginTop: "12px" }}
        >
          Add Appointment
        </Button>
      </div>

      {/* Table Section */}
      <div style={{ background: "#fff", borderRadius: "10px", padding: "15px" }}>
        <h3 style={{ marginBottom: "10px" }}>Appointments</h3>
        <TableContainer component={Paper}>
          <Table style={{ tableLayout: "fixed", width: "100%" }}>
            <TableHead>
              <TableRow>
                <TableCell style={{ fontWeight: "bold", width: "20%" }}>
                  Name
                </TableCell>
                <TableCell style={{ fontWeight: "bold", width: "20%" }}>
                  Date
                </TableCell>
                <TableCell style={{ fontWeight: "bold", width: "20%" }}>
                  Time
                </TableCell>
                <TableCell style={{ fontWeight: "bold", width: "20%" }}>
                  Status
                </TableCell>
                <TableCell
                  style={{ fontWeight: "bold", width: "20%" }}
                  align="center"
                >
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {appointments.length > 0 ? (
                appointments.map((appt, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      {editIndex === index ? (
                        <TextField
                          name="name"
                          value={editData.name}
                          onChange={handleEditChange}
                          size="small"
                        />
                      ) : (
                        appt.name
                      )}
                    </TableCell>
                    <TableCell>
                      {editIndex === index ? (
                        <TextField
                          type="date"
                          name="date"
                          value={editData.date}
                          onChange={handleEditChange}
                          size="small"
                        />
                      ) : (
                        appt.date
                      )}
                    </TableCell>
                    <TableCell>
                      {editIndex === index ? (
                        <TextField
                          type="time"
                          name="time"
                          value={editData.time}
                          onChange={handleEditChange}
                          size="small"
                        />
                      ) : (
                        appt.time
                      )}
                    </TableCell>
                    <TableCell>
                      {editIndex === index ? "Editing..." : "Scheduled"}
                    </TableCell>
                    <TableCell align="center">
                      <Stack
                        direction="row"
                        spacing={1.5}
                        justifyContent="center"
                      >
                        {editIndex === index ? (
                          <>
                            <Button
                              variant="contained"
                              color="success"
                              size="small"
                              onClick={() => handleSave(index)}
                            >
                              Save
                            </Button>
                            <Button
                              variant="outlined"
                              color="secondary"
                              size="small"
                              onClick={handleCancel}
                            >
                              Cancel
                            </Button>
                          </>
                        ) : (
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            onClick={() => handleEdit(index)}
                          >
                            Edit
                          </Button>
                        )}
                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                          onClick={() => handleDelete(index)}
                        >
                          Delete
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No appointments yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
}
