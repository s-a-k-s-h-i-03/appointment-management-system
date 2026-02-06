import React, { useState } from "react";
import "./App.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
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

function App() {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      name: "Sakshi Singh",
      date: "2025-09-24",
      time: "10:30",
      status: "Completed",
    },
  ]);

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
      setAppointments([
        ...appointments,
        { ...formData, id: Date.now(), status: "Pending" },
      ]);
      setFormData({ name: "", date: "", time: "" });
    }
  };

  // Delete appointment
  const handleDelete = (id) => {
    setAppointments(appointments.filter((a) => a.id !== id));
  };

  // Start editing
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditData(appointments[index]);
  };

  // Save edit
  const handleSave = (index) => {
    const updated = [...appointments];
    updated[index] = { ...editData };
    setAppointments(updated);
    setEditIndex(null);
  };

  // Cancel edit
  const handleCancel = () => {
    setEditIndex(null);
  };

  // Update status
  const handleStatusChange = (id, status) => {
    setAppointments(
      appointments.map((a) => (a.id === id ? { ...a, status } : a))
    );
  };

  // Stats calculation
  const totalAppointments = appointments.length;
  const today = appointments.filter(
    (a) => a.date === new Date().toISOString().split("T")[0]
  ).length;
  const completed = appointments.filter((a) => a.status === "Completed").length;
  const missed = appointments.filter((a) => a.status === "Missed").length;

  // Chart data
  const chartData = [
    { name: "Completed", value: completed },
    { name: "Missed", value: missed },
    { name: "Pending", value: totalAppointments - completed - missed },
  ];
  const COLORS = ["#4caf50", "#f44336", "#ff9800"];

  return (
    <div className="app-container">
      <header className="app-header">
        <h2>📅 Appointment Dashboard</h2>
      </header>

      <div className="content">
        <h1>Appointment Management</h1>

        {/* Stats */}
        <div className="stats-cards">
          <div className="stats-card">Total: {totalAppointments}</div>
          <div className="stats-card">Today: {today}</div>
          <div className="stats-card">Completed: {completed}</div>
          <div className="stats-card">Missed: {missed}</div>
        </div>

        {/* Analytics */}
        <div className="analytics">
          <h2>Appointment Analytics</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={chartData} dataKey="value" outerRadius={80} label>
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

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
        <div className="table-container">
          <h3>Appointments</h3>
          <TableContainer component={Paper}>
            <Table style={{ tableLayout: "fixed", width: "100%" }}>
              <TableHead>
                <TableRow>
                  <TableCell style={{ fontWeight: "bold", width: "15%" }}>
                    Name
                  </TableCell>
                  <TableCell style={{ fontWeight: "bold", width: "15%" }}>
                    Date
                  </TableCell>
                  <TableCell style={{ fontWeight: "bold", width: "15%" }}>
                    Time
                  </TableCell>
                  <TableCell style={{ fontWeight: "bold", width: "15%" }}>
                    Status
                  </TableCell>
                  <TableCell
                    style={{ fontWeight: "bold", width: "40%" }} // ✅ Wider Actions column
                    align="center"
                  >
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {appointments.length > 0 ? (
                  appointments.map((appt, index) => (
                    <TableRow key={appt.id}>
                      <TableCell>
                        {editIndex === index ? (
                          <TextField
                            name="name"
                            value={editData.name}
                            onChange={handleEditChange}
                            size="small"
                          />
                        ) : (
                          <b>{appt.name}</b>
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
                      <TableCell>{appt.status}</TableCell>
                      <TableCell align="center">
                        <Stack
                          direction="row"
                          spacing={1.5}
                          justifyContent="center"
                          flexWrap="wrap" // ✅ Buttons wrap instead of squishing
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
                            <>
                              <Button
                                variant="contained"
                                color="primary"
                                size="small"
                                onClick={() => handleEdit(index)}
                              >
                                Edit
                              </Button>
                              <Button
                                variant="contained"
                                color="success"
                                size="small"
                                onClick={() =>
                                  handleStatusChange(appt.id, "Completed")
                                }
                              >
                                Completed
                              </Button>
                              <Button
                                variant="contained"
                                color="warning"
                                size="small"
                                onClick={() =>
                                  handleStatusChange(appt.id, "Missed")
                                }
                              >
                                Missed
                              </Button>
                              <Button
                                variant="contained"
                                color="error"
                                size="small"
                                onClick={() => handleDelete(appt.id)}
                              >
                                Delete
                              </Button>
                            </>
                          )}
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
    </div>
  );
}

export default App;
