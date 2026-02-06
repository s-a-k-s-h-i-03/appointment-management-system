// // src/Components/Analytics.jsx
// import React from "react";
// import { Paper, Typography, Box } from "@mui/material";

// function Analytics({ appointments = [] }) {
//   const appointmentStats = appointments.reduce((acc, appt) => {
//     if (appt?.date) {
//       acc[appt.date] = (acc[appt.date] || 0) + 1;
//     }
//     return acc;
//   }, {});

//   return (
//     <Paper elevation={3} sx={{ mt: 4, p: 3 }}>
//       <Typography variant="h6" gutterBottom>
//         Appointment Analytics
//       </Typography>

//       {Object.keys(appointmentStats).length === 0 ? (
//         <Typography>No data available.</Typography>
//       ) : (
//         Object.entries(appointmentStats).map(([date, count]) => (
//           <Box key={date} sx={{ mb: 1 }}>
//             <Typography>
//               <strong>{date}:</strong> {count} appointment{count > 1 ? "s" : ""}
//             </Typography>
//           </Box>
//         ))
//       )}
//     </Paper>
//   );
// }

// export default Analytics;

import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function Analytics({ appointments }) {
  if (!appointments || appointments.length === 0) {
    return (
      <div className="analytics">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">
          Appointment Analytics
        </h2>
        <p className="text-gray-600 dark:text-gray-300">No data available.</p>
      </div>
    );
  }

  // Count by status
  const completed = appointments.filter((a) => a.status === "Completed").length;
  const missed = appointments.filter((a) => a.status === "Missed").length;
  const pending = appointments.filter((a) => a.status === "Pending").length;

  const data = [
    { name: "Completed", value: completed },
    { name: "Missed", value: missed },
    { name: "Pending", value: pending },
  ];

  const COLORS = ["#4CAF50", "#F44336", "#FF9800"]; // green, red, orange

  return (
    <div className="analytics">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">
        Appointment Analytics
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label={({ name, value }) => `${name}: ${value}`}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Analytics;


