import { styled, Typography, TypographyProps } from "@mui/material";

const StyledTypography = styled(Typography)({
  cursor: "pointer",
  textDecoration: "underline",
});

export const TextButton = ({ children, onClick }: TypographyProps) => {
  return <StyledTypography onClick={onClick}>{children}</StyledTypography>;
};
