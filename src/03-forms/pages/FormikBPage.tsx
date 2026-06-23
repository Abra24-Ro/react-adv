import "../styles/styles.css";
import { FormikErrors, useFormik } from "formik";

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
}

export const FormikBPage = () => {
  const validate = ({ firstName, lastName, email }: FormValues) => {
    const errors: FormikErrors<FormValues> = {};

    if (!firstName.trim()) {
      errors.firstName = "Required";
    } else if (firstName.trim().length > 15) {
      errors.firstName = "Must be 15 characters or less";
    }

    if (!lastName.trim()) {
      errors.lastName = "Required";
    } else if (lastName.trim().length > 15) {
      errors.lastName = "Must be 15 characters or less";
    }

    if (!email.trim()) {
      errors.email = "Required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      errors.email = "Invalid email address";
    }

    return errors;
  };

  const {
    handleChange,
    values,
    handleSubmit,
    errors,
    touched,
    handleBlur,
    isValid,
    dirty,
  } = useFormik<FormValues>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
    },
    onSubmit: (value) => {
      console.log(value);
    },
    validate,
  });

  return (
    <div className="form-page">
      <div className="form-container">
        <h1>Formik Basic Tutorial</h1>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="firstName">First Name</label>
          <input
            className={touched.firstName && errors.firstName ? "has-error" : ""}
            id="firstName"
            type="text"
            name="firstName"
            onBlur={handleBlur}
            onChange={handleChange}
            placeholder="First Name"
            value={values.firstName}
          />
          {touched.firstName && errors.firstName && (
            <span>{errors.firstName}</span>
          )}

          <label htmlFor="lastName">Last Name</label>
          <input
            className={touched.lastName && errors.lastName ? "has-error" : ""}
            id="lastName"
            type="text"
            name="lastName"
            onBlur={handleBlur}
            onChange={handleChange}
            placeholder="Last Name"
            value={values.lastName}
          />
          {touched.lastName && errors.lastName && (
            <span>{errors.lastName}</span>
          )}

          <label htmlFor="email">Email</label>
          <input
            className={touched.email && errors.email ? "has-error" : ""}
            id="email"
            type="email"
            name="email"
            onBlur={handleBlur}
            onChange={handleChange}
            placeholder="Email"
            value={values.email}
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
