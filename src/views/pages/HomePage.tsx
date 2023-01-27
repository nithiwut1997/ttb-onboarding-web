import { applicationStore } from "@/stores/applicationStore";
import { styled } from "@mui/material";
import { observer } from "mobx-react";
import { NextPage } from "next";
import { ApplicantForm, NDIDForm } from "./forms";
import { ResultPage } from "./ResultPage";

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
  padding: "32px 24px",
  background: "#ffffff",
  boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.04)",
  borderRadius: 8,
  height: "80%",
});

export const HomePage: NextPage = observer(() => {
  const renderForm = () => {
    switch (applicationStore.currentStep) {
      case 0:
        return <ApplicantForm />;
      case 1:
        return <NDIDForm />;
      case 2:
        return <ResultPage />;
      default:
        return <ApplicantForm />;
    }
  };

  return (
    <OverFlowContainer>
      <BoxContainer>
        <FormContainer>{renderForm()}</FormContainer>
      </BoxContainer>
    </OverFlowContainer>
  );
});
