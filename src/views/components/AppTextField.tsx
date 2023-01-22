import { styled, TextField, TextFieldProps } from "@mui/material";
import { forwardRef } from "react";

const StyledAppTextField = styled(TextField)({
  marginTop: "1rem",
  marginBottom: "1rem",
  minHeight: "56px",
  "& .MuiFilledInput-root": {
    border: "1px solid #E3E4E8",
    fontWeight: 400,
    background: "#FFFFFF",
    "&.Mui-focused": {
      borderColor: "#ffc107",
    },
    "&.Mui-error": {
      borderColor: "#EB6666",
    },

    "&:hover, &:focus": {
      backgroundColor: "#FFFFFF",
    },

    "&.Mui-disabled": {
      backgroundColor: "#F7F7F8",
      WebkitTextFillColor: "#454754",
    },

    "& .MuiFilledInput-input": {
      borderRadius: "inherit",

      "&.Mui-disabled": {
        backgroundColor: "#F7F7F8",
        WebkitTextFillColor: "#454754",
      },
    },
  },
});

export const AppTextField = forwardRef((props: TextFieldProps, ref) => {
  return (
    <StyledAppTextField
      inputRef={ref}
      {...props}
      variant="filled"
      required={false}
      InputLabelProps={{ shrink: true }}
      InputProps={{
        disableUnderline: true,
        style: { borderRadius: "8px" },
      }}
    />
  );
});
