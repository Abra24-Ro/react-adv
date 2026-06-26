import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";

import logo from "../logo.svg";

import {
  DynamicFormPage,
  FormikAbstract,
  FormikBPage,
  FormikComponentsPage,
  FormikYupPage,
  RegisterFormikPage,
  RegisterPage,
} from "../03-forms";
import "../03-forms/styles/navigation.css";

export const Navigation = () => {
  return (
    <Router>
      <div className="main-layout">
        <nav>
          <img src={logo} alt="React Logo" />

          <ul>
            <li>
              <NavLink
                to="/register"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Register Page
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/formik-basic"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Formik Page
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/formik-yup"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Formik Yup
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/formik-components"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Formik Components
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/formik-abstract"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Formik Abstract
              </NavLink>
              <NavLink
                to="/formik-register"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Formik Register
              </NavLink>

              <NavLink
                to="/dynamic-form"
                className={({ isActive }) => (isActive ? "nav-active" : "")}
              >
                Dynamic form
              </NavLink>
            </li>
          </ul>
        </nav>

        <main className="page-content">
          <Routes>
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/formik-basic" element={<FormikBPage />} />
            <Route path="/formik-yup" element={<FormikYupPage />} />
            <Route
              path="/formik-components"
              element={<FormikComponentsPage />}
            />
            <Route path="/formik-abstract" element={<FormikAbstract />} />
            <Route path="/formik-register" element={<RegisterFormikPage />} />
            <Route path="/dynamic-form" element={<DynamicFormPage />} />

            <Route path="/" element={<h1>Home</h1>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};
