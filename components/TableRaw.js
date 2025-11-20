"use client"
import React, { useState } from "react";
import report from "@/app/data/report.json";
import Link from "next/link";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

export const TableRaw = ({ query }) => {
  const [markRange, setMarkRange] = useState("all");

  const lowerQuery = query.toLowerCase();

  // Convert object to array
  const studentsArray = Object.entries(report).map(([id, data]) => ({
    id,
    ...data,
  }));

  // Total student count
  const totalCount = studentsArray.length;

  // Filter by query + mark range
  const filteredStudents = studentsArray.filter((s) => {
    const matchesQuery =
      s.name.toLowerCase().includes(lowerQuery) ||
      s.rollNumber.toLowerCase().includes(lowerQuery);

    let matchesRange = true;

    if (markRange !== "all") {
      const [min, max] = markRange.split("-").map(Number);
      matchesRange = s.aptitudeScore >= min && s.aptitudeScore <= max;
    }

    return matchesQuery && matchesRange;
  });

  // Filtered count
  const filteredCount = filteredStudents.length;

  return (
    <TableContainer component={Paper}>
      {/* FILTER SECTION */}
      <div className="flex w-full gap-10 py-2 items-center px-4 overflow-x-auto min-w-[500px]">
        
        {/* mark filter */}
        <div className="flex items-center gap-3">
          <h3 className="font-bold text-sm">Filter By Mark Range</h3>

          <select
            className="border border-gray-300 px-4 py-1 rounded-md"
            value={markRange}
            onChange={(e) => setMarkRange(e.target.value)}
          >
            <option value="all">All Marks</option>
            <option value="0-10">0 - 10</option>
            <option value="11-20">11 - 20</option>
            <option value="21-25">21 - 25</option>
          </select>
        </div>

        {/* counts */}
        <div className="flex items-center gap-6">
          <h3 className="text-sm">
            <span className="font-bold">Total:</span> {totalCount}
          </h3>
          <h3 className="text-sm">
            <span className="font-bold">Filtered:</span> {filteredCount}
          </h3>
        </div>

      </div>

      {/* TABLE SECTION */}
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#e0e0e0" }}>
            <TableCell sx={{ fontWeight: "bold", fontSize: "20px" }}>S.No</TableCell>
            <TableCell sx={{ fontWeight: "bold", fontSize: "20px" }}>Name</TableCell>
            <TableCell sx={{ fontWeight: "bold", fontSize: "20px" }}>Roll</TableCell>
            <TableCell sx={{ fontWeight: "bold", fontSize: "20px" }}>Morality</TableCell>
            <TableCell sx={{ fontWeight: "bold", fontSize: "20px" }}>Aptitude</TableCell>
            <TableCell sx={{ fontWeight: "bold", fontSize: "20px" }}>View More</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((s) => (
              <TableRow key={s.id}>
                <TableCell>{s.id.substring(2)}</TableCell>
                <TableCell>{s.name}</TableCell>
                <TableCell>{s.rollNumber}</TableCell>
                <TableCell>{s.morality}</TableCell>
                <TableCell>
                  {s.aptitudeScore}/{s.maxAptitudeScore}
                </TableCell>
                <TableCell>
                  <Link
                    href={`/student/${s.id}`}
                    style={{
                      color: "white",
                      cursor: "pointer",
                      backgroundColor: "#005285",
                      padding: "5px 15px",
                      textDecoration: "none",
                      borderRadius: "6px",
                    }}
                  >
                    View
                  </Link>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={6}
                style={{ textAlign: "center", padding: "20px" }}
              >
                No student found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
