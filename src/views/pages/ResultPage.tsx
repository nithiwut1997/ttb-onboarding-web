import { getOnboardingApplicationService } from "@/services/getOnboardingApplicationService";
import { applicationStore } from "@/stores/applicationStore";
import { styled, Typography } from "@mui/material";
import { observer } from "mobx-react";
import { SyntheticEvent, useState } from "react";
import { AlertError, AppButton } from "../components";

const ResultPageContainer = styled("div")({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  minWidth: 500,
  overflow: "auto",
});

const ButtonContainer = styled("div")({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  marginTop: 120,
});

const ImageContainer = styled("div")({
  display: "flex",
});

const StyledImage = styled("img")({
  flex: 1,
  width: 280,
});

export const ResultPage = observer(() => {
  const { applicant } = applicationStore;
  const [openSnackBar, setOpenSnackBar] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async () => {
    try {
      const applicationResponse = await getOnboardingApplicationService.get(
        applicationStore.idNumber
      );
      applicationStore.setApplicant(applicationResponse);
      applicationStore.setBase64OfImage(applicationResponse.imageEncoded);
    } catch (error) {
      console.log(error);
      setErrorMessage("Something went wrong!");
      setOpenSnackBar(true);
    }
  };

  const handleBack = () => {
    applicationStore.toFirstStep();
  };

  const handleCloseSnackBar = (event?: SyntheticEvent, reason?: string) => {
    if (reason === "clickaway") {
      return;
    }

    setOpenSnackBar(false);
  };

  return (
    <ResultPageContainer>
      <Typography variant="subtitle1" align="center">
        ลงทะเบียนใช้บริการสำเร็จ
      </Typography>
      <ImageContainer>
        <StyledImage src={applicationStore.base64OfImage} alt="" />
      </ImageContainer>
      <br />
      <Typography variant="body1">
        เลขบัตรประชาชน: {applicant.idNumber}
      </Typography>
      <br />
      <Typography variant="body1">
        First name: {applicant.firstNameEn}
      </Typography>
      <br />
      <Typography variant="body1">Last name: {applicant.lastNameEn}</Typography>
      <br />
      <Typography variant="body1">ชื่อ: {applicant.firstNameTh}</Typography>
      <br />
      <Typography variant="body1">นามสกุล: {applicant.lastNameTh}</Typography>
      <br />
      <Typography variant="body1">วันเกิด: {applicant.birthDate}</Typography>
      <br />
      <Typography variant="body1">
        หมายเลขโทรศัพท์มือถือ: {applicant.mobileNo}
      </Typography>
      <br />
      <Typography variant="body1">อีเมล: {applicant.email}</Typography>
      <ButtonContainer>
        <AppButton color="primary" variant="contained" onClick={handleSubmit}>
          แสดงข้อมูล
        </AppButton>
        <br />
        <AppButton color="primary" variant="outlined" onClick={handleBack}>
          กลับหน้าหลัก
        </AppButton>
      </ButtonContainer>

      <AlertError
        open={openSnackBar}
        autoHideDuration={4000}
        onClose={handleCloseSnackBar}
      >
        {errorMessage}
      </AlertError>
    </ResultPageContainer>
  );
});
