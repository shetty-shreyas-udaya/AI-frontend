import React from "react";
import {BrowserRouter as Router, Route, Routes, Navigate} from "react-router-dom";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import PostList from "./components/Feed/PostList";
import CreatePost from "./components/Post/CreatePost";
import PostDetail from "./components/Post/PostDetail";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/" element={<PostList />} />
        <Route path="*" element={<Navigate to="/" replace/>} />
        <Route path="/post/:id" element={<PostDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
