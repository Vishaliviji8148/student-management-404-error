import { NavLink } from "react-router-dom";

import {
  Home,
  Users,
  Info,
  LayoutDashboard
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">

      <h3>MENU</h3>

      <NavLink to="/" end>
        <LayoutDashboard size={20} />
        Dashboard
      </NavLink>

      <NavLink to="/students">
        <Users size={20} />
        Students
      </NavLink>

      <NavLink to="/about">
        <Info size={20} />
        About
      </NavLink>

    </aside>
  );
}

export default Sidebar;