import { FormHelperText, styled, Typography } from "@mui/material";
import { UploadButton } from "./UploadButton";

type Props = {
  onChange: (e: Blob) => void;
  helperText?: string;
};

const ImageUploaderContainer = styled("div")({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  background: "#f7f7f7",
  borderRadius: 5,
  padding: 8,
  color: "grey",
});

const StyledFormHelperText = styled(FormHelperText)({
  height: "1rem",
  marginLeft: 14,
  marginRight: 14,
  marginBottom: 14,
});

export const ImageUploader = ({ onChange, helperText = "" }: Props) => {
  return (
    <>
      <ImageUploaderContainer>
        <UploadButton onChanged={onChange} />
        <Typography variant="caption">
          *ควรเป็นรูปหน้าตรงชัดเจน ไฟล์ .jpg / .jpeg / .png 640*640
          ขนาดไฟล์ไม่เกิน 3mb
        </Typography>
      </ImageUploaderContainer>
      <StyledFormHelperText error={helperText.length > 0}>
        {helperText}
      </StyledFormHelperText>
    </>
  );
};
