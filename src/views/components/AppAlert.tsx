import { Alert, AlertProps } from "@mui/material";
import { forwardRef } from "react";

export const AppAlert = forwardRef<HTMLDivElement, AlertProps>(
  (props: AlertProps, ref) => {
    return <Alert ref={ref} elevation={6} variant="filled" {...props} />;
  }
);
