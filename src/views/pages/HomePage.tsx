import { styled, TextField, Typography } from "@mui/material";
import { NextPage } from "next";

const OverFlowContainer = styled("div")({
  position: "absolute",
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  overflow: "auto",
});

const BoxContainer = styled("div")({
  display: "flex",
  height: "100%",
  justifyContent: "center",
  alignItems: "center",
});

const FormContainer = styled("div")({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  minWidth: 500,
  padding: "32px 24px",
  background: "#ffffff",
  boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.04)",
  borderRadius: 8,
});

const ApplicantFormContainer = styled("form")({
  position: "relative",
  display: "flex",
  flexDirection: "column",
});

export const HomePage: NextPage = () => {
  return (
    <OverFlowContainer>
      <BoxContainer>
        <FormContainer>
          <ApplicantFormContainer>
            <Typography>ข้อมูลผู้ขอใช้บริการ</Typography>
          </ApplicantFormContainer>
        </FormContainer>
      </BoxContainer>
    </OverFlowContainer>
  );
};
