import "./SideBar.css";
import { NavLink } from "react-router-dom";

export default function SideBar() {
  <div className="Sidebar">
    <nav>
      <ul>
        <li>
          <NavLink to="/statehooks">Built-in React Hooks</NavLink>
        </li>
        <li>
          <NavLink to="/community">Community</NavLink>
        </li>
        <li>
          <NavLink to="/resources">Resources</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        <li>
          <NavLink to="/users">Users</NavLink>
        </li>
      </ul>
    </nav>
  </div>;
}
