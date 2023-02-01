import { Snackbar } from "@mui/material";
import { AppAlert } from "./AppAlert";

export const AlertError = (props: any) => {
  const { children, ...rest } = props;
  return (
    <Snackbar
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      {...rest}
    >
      <AppAlert severity="error">{children}</AppAlert>
    </Snackbar>
  );
};
