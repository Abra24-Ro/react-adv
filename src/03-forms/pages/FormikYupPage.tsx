import "../styles/styles.css";
import { useFormik } from "formik";
import * as Yup from "yup";

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
}

export const FormikYupPage = () => {
  const { handleSubmit, errors, touched, isValid, dirty, getFieldProps } =
    useFormik<FormValues>({
      initialValues: {
        firstName: "",
        lastName: "",
        email: "",
      },

      onSubmit: (values) => {
        console.log(values);
      },

      validationSchema: Yup.object({
        firstName: Yup.string()
          .trim()
          .max(15, "Máximo 15 caracteres")
          .required("El nombre es requerido"),

        lastName: Yup.string()
          .trim()
          .max(15, "Máximo 15 caracteres")
          .required("El apellido es requerido"),

        email: Yup.string()
          .trim()
          .email("El email no es válido")
          .required("El email es requerido"),
      }),
    });

  return (
    <div className="form-page">
      <div className="form-container">
        <h1>Formik Yup</h1>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="firstName">First Name</label>
          <input
            className={touched.firstName && errors.firstName ? "has-error" : ""}
            id="firstName"
            type="text"
            placeholder="First Name"
            {...getFieldProps("firstName")}
          />
          {touched.firstName && errors.firstName && (
            <span>{errors.firstName}</span>
          )}

          <label htmlFor="lastName">Last Name</label>
          <input
            className={touched.lastName && errors.lastName ? "has-error" : ""}
            id="lastName"
            type="text"
            placeholder="Last Name"
            {...getFieldProps("lastName")}
          />
          {touched.lastName && errors.lastName && (
            <span>{errors.lastName}</span>
          )}

          <label htmlFor="email">Email</label>
          <input
            className={touched.email && errors.email ? "has-error" : ""}
            id="email"
            type="email"
            placeholder="Email"
            {...getFieldProps("email")}
          />
          {touched.email && errors.email && <span>{errors.email}</span>}

          <button disabled={!isValid || !dirty} type="submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};
