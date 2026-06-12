import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import { LazyPage, LazyPage2, LazyPage3 } from "..";

const LazyLayout = () => {
  const estados = [
    "Buen desempeño academico",
    "Desempeño promedio ,puede mejorar",
    "riesgo academico",
  ];

  const buscarEstado = (resultado: string) => {
    for (const estado in estados) {
      if (estado === resultado) {
        return "";
      }
    }
    return "estado no encontrado";
  };

  return (
    <div >
      <h2>Lazy Layout Page</h2>
      <p>this is a page </p>

      <ul>
        <li>
          <NavLink
            to="/lazyload/lazy1"
            className={({ isActive }) => (isActive ? "nav-active" : undefined)}
          >
            lazy1
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/lazyload/lazy2"
            className={({ isActive }) => (isActive ? "nav-active" : undefined)}
          >
            lazy2
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/lazyload/lazy3"
            className={({ isActive }) => (isActive ? "nav-active" : undefined)}
          >
            lazy3
          </NavLink>
        </li>
      </ul>

      <Routes>
        <Route path="lazy1" element={<LazyPage />} />
        <Route path="lazy2" element={<LazyPage2 />} />
        <Route path="lazy3" element={<LazyPage3 />} />

        <Route path="*" element={<Navigate replace to="lazy1" />} />
      </Routes>
    </div>
  );
};

export default LazyLayout;
