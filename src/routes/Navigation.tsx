import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Navigate,
} from "react-router-dom";
import logo from "../logo.svg";

import { router } from "./routes";
import { Suspense } from "react";

export const Navigation = () => {
  return (
    <Router>
      <div className="main-layout">
        <nav>
          <img src={logo} alt="React Logo" />
          <ul>
            {router.map(({ to, name, path }) => (
              <li key={path}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    isActive ? "nav-active" : undefined
                  }
                >
                  {name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Keep the navigation visible while lazy pages load by wrapping only the routes in Suspense */}
        <Suspense fallback={<span>Loading....</span>}>
          <Routes>
            {router.map(({ path, Component }) => (
              <Route key={path} path={path} element={<Component />} />
            ))}

            <Route
              path="/*"
              element={<Navigate to={router[0]?.to ?? "/"} replace />}
            />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
};
