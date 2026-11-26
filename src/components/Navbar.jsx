import { GraduationCap, Bell, Search } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <GraduationCap size={30} />
        <h2>StudentHub</h2>
      </div>

      <div className="search-box">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search students..."
        />
      </div>

      <div className="nav-profile">
        <Bell size={22} />
        <div className="avatar">A</div>
        <span>Admin</span>
      </div>

    </nav>
  );
}

export default Navbar;