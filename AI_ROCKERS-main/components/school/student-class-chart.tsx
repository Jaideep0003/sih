"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Student } from "./student-management" // Import the Student type

interface StudentClassChartProps {
  students: Student[];
}

export function StudentClassChart({ students }: StudentClassChartProps) {
  // Process user data to count students per class
  const data = students.reduce((acc, user) => {
    const existingClass = acc.find(item => item.name === user.class);
    if (existingClass) {
      existingClass.total += 1;
    } else {
      acc.push({ name: user.class, total: 1 });
    }
    return acc;
  }, [] as { name: string; total: number }[]).sort((a, b) => a.name.localeCompare(b.name)); // Sort classes alphabetically

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="name"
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
        <Bar dataKey="total" fill="#adfa1d" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}