import "../styles/styles.css";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { MyCheckbox, Myselect, MyTextInput } from "../";

export const FormikAbstract = () => {
  return (
    <div className="form-page">
      <div className="form-container">
        <h1>Formik Abstract Components</h1>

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
              "Necesitas aceptar los términos y condiciones de uso",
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
              <MyTextInput
                name="firstName"
                label="First Name"
                placeholder="First name"
              />

              <MyTextInput
                name="lastName"
                label="Last Name"
                placeholder="Last name"
              />

              <MyTextInput
                name="email"
                label="Email"
                placeholder="johndoe@gmail.com"
                type="email"
              />

              <Myselect id="jobType" name="jobType" label="Job Type">
                <option value="">Pick Something</option>
                <option value="developer">Developer</option>
                <option value="designer">Designer</option>
                <option value="it-senior">IT Senior</option>
                <option value="it-junior">IT Junior</option>
              </Myselect>

              <MyCheckbox name="terms" label="Terms and conditions" />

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
