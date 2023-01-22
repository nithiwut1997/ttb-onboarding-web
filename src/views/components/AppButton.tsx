import { Button, ButtonProps, styled } from "@mui/material";

const StyledButton = styled(Button)({
  minWidth: 150,
});

export const AppButton = (props: ButtonProps) => {
  const { children, ...restProp } = props;
  return <StyledButton {...restProp}>{children}</StyledButton>;
};
