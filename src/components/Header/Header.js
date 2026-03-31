import "./Header.css";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div className="Header">
      <Link to="/">
        <h1>Products</h1>
      </Link>
    </div>
  );
}
