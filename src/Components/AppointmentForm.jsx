import React, { useState, useEffect } from "react";
import { TextField, Button, Paper, Typography, Alert } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

function AppointmentForm({ onSave, editingAppointment }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (editingAppointment) {
      setName(editingAppointment.name);
      setDate(dayjs(editingAppointment.date)); // load ISO date/time into picker
    }
  }, [editingAppointment]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !date) {
      setError("Both name and date are required.");
      return;
    }
    setError(null);

    if (editingAppointment) {
      onSave({ id: editingAppointment.id, name, date: date.toISOString() });
    } else {
      onSave({ name, date: date.toISOString() });
    }

    setName("");
    setDate(null);
  };

  return (
    <Paper
      elevation={3}
      sx={{
        padding: 3,
        background: "linear-gradient(90deg, #bbfbfcff 0%, #00b2f8ff 100%)",
      }}
    >
      <Typography variant="h6" gutterBottom>
        {editingAppointment ? "Edit Appointment" : "Add Appointment"}
      </Typography>
      <form className="appointment-form" onSubmit={handleSubmit}>
        {/* ✅ Proper Name Field */}
        <TextField
          fullWidth
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          margin="normal"
          variant="outlined"
          color="primary"
        />

        {/* ✅ Only ONE DateTime Picker */}
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DateTimePicker
            label="Select Date & Time"
            value={date}
            onChange={(newValue) => setDate(newValue)}
            slotProps={{
              textField: {
                fullWidth: true,
                margin: "normal",
              },
            }}
          />
        </LocalizationProvider>

        {error && <Alert severity="error">{error}</Alert>}

        <Button
          variant="contained"
          color={editingAppointment ? "secondary" : "success"}
          type="submit"
          sx={{
            marginTop: 2,
            background: editingAppointment
              ? "linear-gradient(90deg, #4776e6 0%, #8e54e9 100%)"
              : "linear-gradient(90deg, #a043ceff 0%, #71189dff 100%)",
          }}
        >
          {editingAppointment ? "Update Appointment" : "Add Appointment"}
        </Button>
      </form>
    </Paper>
  );
}

export default AppointmentForm;
