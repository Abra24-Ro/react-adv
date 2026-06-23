import { ChangeEvent, useState } from "react";
// import { InputsValues } from "../interface";

export const useForm = <T>(initialValues: T) => {
  const [formData, setFormData] = useState(initialValues);

  const onChange = (event: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    const dataInput = event.target.name;

    setFormData((prev) => ({
      ...prev,
      [dataInput]: event.target.value,
    }));
  };

  const resetForm = () => setFormData({ ...initialValues });

  const isValidEmail = (email: string) => {
    const re =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
  };

  return {
    resetForm,
    ...formData,
    formData,
    onChange,
    isValidEmail,
  };
};
