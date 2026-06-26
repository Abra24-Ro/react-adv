import "../styles/styles.css";
import * as Yup from "yup";
import { Formik, Form, Field, ErrorMessage } from "formik";

export const RegisterFormikPage = () => {
  return (
    <div className="form-page">
      <div className="form-container">
        <h1>Register Formik Page</h1>

        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            repeatPassword: "",
          }}
          validateOnMount
          onSubmit={async (values, { resetForm, setSubmitting }) => {
            try {
              console.log("Enviando...", values);

              await new Promise((resolve) => setTimeout(resolve, 2000));

              resetForm();
            } catch (error) {
              console.log(error);
            } finally {
              setSubmitting(false);
            }
          }}
          validationSchema={Yup.object({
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

            password: Yup.string()
              .required("La contraseña es requerida")
              .min(8, "La contraseña debe tener mínimo 8 caracteres"),

            repeatPassword: Yup.string()
              .required("Debes repetir la contraseña")
              .oneOf([Yup.ref("password")], "Las contraseñas deben coincidir"),
          })}
        >
          {({ dirty, isValid, isSubmitting }) => (
            <Form noValidate>
              <Field
                id="firstName"
                name="firstName"
                type="text"
                placeholder="First Name"
              />
              <ErrorMessage name="firstName" component="span" />

              <Field
                id="lastName"
                name="lastName"
                type="text"
                placeholder="Last Name"
              />
              <ErrorMessage name="lastName" component="span" />

              <Field id="email" name="email" type="email" placeholder="Email" />
              <ErrorMessage name="email" component="span" />

              <Field
                id="password"
                name="password"
                type="password"
                placeholder="Password"
              />
              <ErrorMessage name="password" component="span" />

              <Field
                id="repeatPassword"
                name="repeatPassword"
                type="password"
                placeholder="Repeat Password"
              />
              <ErrorMessage name="repeatPassword" component="span" />

              <button
                disabled={!isValid || !dirty || isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Enviando..." : "Submit"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
