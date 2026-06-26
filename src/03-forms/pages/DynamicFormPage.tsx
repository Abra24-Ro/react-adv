import { Formik, Form } from "formik";
import * as Yup from "yup";

import { MyTextInput } from "../components/MyTextInput";
import { Myselect } from "../components/Myselect";
import { registerFormFields } from "../data/register-form-fields";

const initialValues = registerFormFields.reduce<Record<string, string>>(
  (values, field) => {
    values[field.name] = field.value;
    return values;
  },
  {},
);

const validationSchema = Yup.object(
  registerFormFields.reduce<Record<string, Yup.StringSchema>>(
    (validationsSchema, field) => {
      let schema = Yup.string();

      if (!field.validations) {
        return validationsSchema;
      }

      for (const rule of field.validations) {
        if (rule.type === "required") {
          schema = schema.required(rule.message);
        }

        if (rule.type === "email") {
          schema = schema.email(rule.message);
        }

        if (rule.type === "minLength") {
          schema = schema.min(rule.value, rule.message);
        }
      }

      validationsSchema[field.name] = schema;

      return validationsSchema;
    },
    {},
  ),
);

export const DynamicFormPage = () => {
  return (
    <div className="form-page">
      <div className="form-container">
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            console.log(values);
          }}
        >
          {() => (
            <Form className="p-t">
              {registerFormFields.map((field) => {
                if (field.type === "select") {
                  return (
                    <Myselect
                      key={field.name}
                      name={field.name}
                      label={field.label}
                    >
                      <option value="">Select an option</option>

                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Myselect>
                  );
                }

                return (
                  <MyTextInput
                    key={field.name}
                    type={field.type}
                    name={field.name}
                    label={field.label}
                    placeholder={field.placeholder}
                  />
                );
              })}

              <button type="submit">Submit</button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
