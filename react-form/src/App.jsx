import React from "react";
import StudentForm from "./components/StudentForm";
import SearchBar from "./components/SearchBar";
import StudentTable from "./components/StudentTable";
import "./index.css";

export default function App() {
  return (
    <div className="container">
      <h1 className="title">React Form - Validation (Redux)</h1>
      <div className="layout">
        <div className="left">
          <StudentForm />
        </div>
        <div className="right">
          <SearchBar />
          <StudentTable />
        </div>
      </div>
    </div>
  );
}
