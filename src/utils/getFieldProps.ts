import { useFormik } from "formik";
import _ from "lodash";

export const getFieldProps = (formik: any, name: string, initialValue = "") => {
  const isTouched = _.get(formik.touched, name);
  const errorMessage = _.get(formik.errors, name);
  const value = _.get(formik.values, name, initialValue) ?? "";

  return {
    name,
    value,
    onChange: formik.handleChange,
    onBlur: () => {
      formik.setFieldTouched(name, true);
    },
    error: isTouched && !_.isNil(errorMessage),
    helperText: isTouched ? errorMessage : null,
  };
};
