import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="w-full border-b bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4">
        <ul className="flex gap-6 py-3 text-sm font-medium">
          <li>
            <Link to="/">Inicio</Link>
          </li>
          <li>
            <Link to="/productos">Productos</Link>
          </li>
          <li>
            <Link to="/contacto">Contacto</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};