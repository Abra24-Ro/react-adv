import "../styles/styles.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export const FormikComponentsPage = () => {
  return (
    <div className="form-page">
      <div className="form-container">
        <h1>Formik components</h1>

        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            email: "",
            terms: false,
            jobType: "",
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

            terms: Yup.boolean().oneOf(
              [true],
              "Necesitas aceptar los términos y condiciones de uso"
            ),

            jobType: Yup.string()
              .required("Tienes que elegir un tipo")
              .notOneOf(["it-junior"], "Esta opción no está permitida"),
          })}
          onSubmit={(values) => {
            console.log(values);
          }}
        >
          {({ dirty, isValid }) => (
            <Form noValidate>
              <label htmlFor="firstName">First Name</label>
              <Field
                id="firstName"
                name="firstName"
                type="text"
                placeholder="First Name"
              />
              <ErrorMessage name="firstName" component="span" />

              <label htmlFor="lastName">Last Name</label>
              <Field
                id="lastName"
                name="lastName"
                type="text"
                placeholder="Last Name"
              />
              <ErrorMessage name="lastName" component="span" />

              <label htmlFor="email">Email</label>
              <Field
                id="email"
                name="email"
                type="email"
                placeholder="Email"
              />
              <ErrorMessage name="email" component="span" />

              <label htmlFor="jobType">Job Type</label>
              <Field id="jobType" name="jobType" as="select">
                <option value="">Pick Something</option>
                <option value="developer">Developer</option>
                <option value="designer">Designer</option>
                <option value="it-senior">IT Senior</option>
                <option value="it-junior" >IT Junior</option>
              </Field>
              <ErrorMessage name="jobType" component="span" />

              <label className="checkbox-label">
                <Field name="terms" type="checkbox" />
                Terms and conditions
              </label>
              <ErrorMessage name="terms" component="span" />

              <button disabled={!isValid || !dirty} type="submit">
                Submit
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};