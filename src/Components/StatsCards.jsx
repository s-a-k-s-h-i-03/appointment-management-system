// // // src/components/StatsCards.jsx

//  import React from "react";
//  import { Grid, Card, CardContent, Typography } from "@mui/material";
//  import EventIcon from "@mui/icons-material/Event";
//  import TodayIcon from "@mui/icons-material/Today";
//  import DoneIcon from "@mui/icons-material/Done";
//  import CancelIcon from "@mui/icons-material/Cancel";

//  function StatsCards({ total, today, completed, missed }) {
//    const stats = [
//          { label: "Total Appointments", value: total, icon: <EventIcon /> },
//      { label: "Today", value: today, icon: <TodayIcon /> },
//      { label: "Completed", value: completed, icon: <DoneIcon /> },
//      { label: "Missed", value: missed, icon: <CancelIcon /> },
//    ];

//    return (
//      <Grid container spacing={2} sx={{ mt: 2 }}>
//        {stats.map((stat) => (
//          <Grid item xs={12} sm={6} md={3} key={stat.label}>
//            <Card>
//              <CardContent>
//                {stat.icon}
//                <Typography variant="h6">{stat.label}</Typography>
//                <Typography variant="h5">{stat.value}</Typography>
//              </CardContent>
//            </Card>
//          </Grid>
//        ))}
//      </Grid>
//    );
//  }

//  export default StatsCards;


import React from "react";

function StatsCards({ appointments }) {
  const total = appointments.length;

  // Format today as YYYY-MM-DD
  const todayStr = new Date().toISOString().split("T")[0];

  const today = appointments.filter(
    (appt) => appt.date === todayStr
  ).length;

  const completed = appointments.filter(
    (appt) => appt.status === "Completed"
  ).length;

  const missed = appointments.filter(
    (appt) => appt.status === "Missed"
  ).length;

  return (
    <div className="stats-cards">
      <div className="stats-card">Total Appointments: {total}</div>
      <div className="stats-card">Today: {today}</div>
      <div className="stats-card">Completed: {completed}</div>
      <div className="stats-card">Missed: {missed}</div>
    </div>
  );
}

export default StatsCards;

