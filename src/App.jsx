
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import "./App.css";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <div className="dashboard-body">
        <Sidebar />
        <main className="main-content">
          {children}
        </main>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={
          <Layout><Home /></Layout>
        } />

        <Route path="/students" element={
          <Layout><Students /></Layout>
        } />

        <Route path="/students/:id" element={
          <Layout><StudentDetails /></Layout>
        } />

        <Route path="/about" element={
          <Layout><About /></Layout>
        } />

        {/* Any incorrect URL */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
