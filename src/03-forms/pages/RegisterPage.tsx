import "../styles/styles.css";
import { useForm } from "../hooks/useForm";
import type { InputsValues } from "../interface";

export const RegisterPage = () => {
  const {
    onChange,
    email,
    name,
    password,
    repeatPassword,
    resetForm,
    isValidEmail,
  } = useForm<InputsValues>({
    email: "",
    name: "",
    password: "",
    repeatPassword: "",
  });

  const onSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    resetForm();
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <h1>Register Page</h1>

        <form onSubmit={onSubmit} noValidate>
          <input
            required
            type="text"
            placeholder="Name"
            value={name}
            name="name"
            onChange={onChange}
          />
          <input
            required
            type="email"
            placeholder="Email"
            name="email"
            value={email}
            onChange={onChange}
            className={`${!isValidEmail(email) && "has-error"}`}
          />
          {!isValidEmail(email) && <span>Ingresa un Email valido</span>}
          <input
            required
            type="password"
            placeholder="Password"
            value={password}
            name="password"
            onChange={onChange}
          />
          <input
            required
            type="password"
            name="repeatPassword"
            placeholder="Repeat password"
            value={repeatPassword}
            onChange={onChange}
          />

          <button>Send</button>
        </form>
      </div>{" "}
    </div>
  );
};
