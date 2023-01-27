import { applicationStore } from "@/stores/applicationStore";
import { styled, Typography } from "@mui/material";
import { observer } from "mobx-react";

const ResultPageContainer = styled("div")({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  minWidth: 500,
  overflow: "auto",
});

const ImageContainer = styled("div")({
  display: "flex",
});

const StyledImage = styled("img")({
  flex: 1,
  width: 280,
});

export const ResultPage = observer(() => {
  return (
    <ResultPageContainer>
      <Typography variant="subtitle1" align="center">
        ลงทะเบียนใช้บริการสำเร็จ
      </Typography>
      <ImageContainer>
        <StyledImage src={applicationStore.base64OfImage} alt="" />
      </ImageContainer>
      <br />
      <Typography variant="body1">เลขบัตรประชาชน:</Typography>
      <br />
      <Typography variant="body1">First name:</Typography>
      <br />
      <Typography variant="body1">Last name:</Typography>
      <br />
      <Typography variant="body1">ชื่อ:</Typography>
      <br />
      <Typography variant="body1">นามสกุล:</Typography>
      <br />
      <Typography variant="body1">วันเกิด:</Typography>
      <br />
      <Typography variant="body1">หมายเลขโทรศัพท์มือถือ:</Typography>
      <br />
      <Typography variant="body1">อีเมล:</Typography>
    </ResultPageContainer>
  );
});
