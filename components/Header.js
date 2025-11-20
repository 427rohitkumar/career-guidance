"use client"
import React from 'react'
import TextField from "@mui/material/TextField";

export const Header = ({ query, setQuery }) => {
  return (
    <TextField
        label="Search by Name or Roll"
        variant="outlined"
        fullWidth
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
  )
}
