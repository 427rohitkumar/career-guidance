"use client"
import { Header } from "@/components/Header";
import { TableRaw } from "@/components/TableRaw";
import { useState } from "react";



export default function Home() {
  const [query, setQuery] = useState("");
  return (
    <div className="w-full flex flex-col gap-6 lg:gap-8 p-4 lg:p-14">
      <Header query={query} setQuery={setQuery} />
      <TableRaw query={query} />
    </div>
  );
}
