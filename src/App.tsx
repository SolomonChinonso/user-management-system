import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import UserList from "./feat/users/UserList";
import UserForm from "./feat/users/UserForm";
import UserDetail from "./feat/users/UserDetail";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <Routes>
          <Route path="/" element={<Navigate to="/users" replace />} />

          <Route path="/users" element={<UserList />} />
          <Route path="/users/:id" element={<UserDetail />} />
          <Route path="/add-user" element={<UserForm />} />

          {/* Edit route */}
          <Route path="/edit-user/:id" element={<UserForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;