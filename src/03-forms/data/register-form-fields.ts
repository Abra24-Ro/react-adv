export type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  favoriteGame: string;
};

type SelectOption = {
  value: string;
  label: string;
};

type ValidationRule =
  | {
      type: "required";
      message: string;
    }
  | {
      type: "email";
      message: string;
    }
  | {
      type: "minLength";
      value: number;
      message: string;
    };

type InputField = {
  type: "text" | "email" | "password";
  name: keyof FormValues;
  placeholder: string;
  label: string;
  value: string;
  validations?: ValidationRule[];
};

type SelectField = {
  type: "select";
  name: keyof FormValues;
  label: string;
  value: string;
  options: SelectOption[];
  validations?: ValidationRule[];
};

export type FormField = InputField | SelectField;


export const registerFormFields: FormField[] = [
  {
    type: "text",
    name: "firstName",
    placeholder: "Rob",
    label: "First Name",
    value: "Juan",
    validations: [
      {
        type: "required",
        message: "El nombre es obligatorio",
      },
    ],
  },
  {
    type: "text",
    name: "lastName",
    placeholder: "Ojeda",
    label: "Last Name",
    value: "",
    validations: [
      {
        type: "required",
        message: "El apellido es obligatorio",
      },
    ],
  },
  {
    type: "email",
    name: "email",
    placeholder: "rob@example.com",
    label: "Email",
    value: "",
    validations: [
      {
        type: "required",
        message: "El email es obligatorio",
      },
      {
        type: "email",
        message: "El email no es válido",
      },
    ],
  },
  {
    type: "password",
    name: "password",
    placeholder: "********",
    label: "Password",
    value: "",
    validations: [
      {
        type: "required",
        message: "La contraseña es obligatoria",
      },
      {
        type: "minLength",
        value: 6,
        message: "La contraseña debe tener mínimo 6 caracteres",
      },
    ],
  },
  {
    type: "select",
    name: "favoriteGame",
    label: "Favorite Game",
    value: "",
    options: [
      {
        value: "super-smash",
        label: "Super Smash",
      },
      {
        value: "left-4-dead",
        label: "Left 4 Dead",
      },
      {
        value: "call-of-duty",
        label: "Call of Duty",
      },
    ],
    validations: [
      {
        type: "required",
        message: "Selecciona un juego",
      },
    ],
  },
];