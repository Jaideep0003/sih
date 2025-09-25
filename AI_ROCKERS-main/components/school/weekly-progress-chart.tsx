"use client"

import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts"
import { Student } from "./student-management" // Import the Student type
 
interface WeeklyProgressChartProps {
  students: Student[];
}

// Helper to format a date as 'YYYY-MM-DD'
const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export function WeeklyProgressChart({ students }: WeeklyProgressChartProps) {
  // 1. Prepare data for the last 7 days
  const last7DaysData = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return {
      date: formatDate(d),
      // Format for display on the X-axis (e.g., "Mon")
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      newStudents: 0,
    };
  }).reverse(); // Reverse to have the oldest day first

  // 2. Count new students for each of the last 7 days
  students.forEach(student => {
    const joinDate = student.joinDate;
    const dayData = last7DaysData.find(d => d.date === joinDate);
    if (dayData) {
      dayData.newStudents += 1;
    }
  });

  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={last7DaysData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="day"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
        />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="newStudents" name="New Students" stroke="#8884d8" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  )
}