import { applicationStore } from "@/stores/applicationStore";
import { AppButton, ImageUploader, TextButton } from "@/views/components";
import { styled, Typography } from "@mui/material";
import { useFormik } from "formik";
import { observer } from "mobx-react";
import * as Yup from "yup";
import { submitOnboardingFormService } from "@/services/submitOnboardingFormService";

const NDIDFormContainer = styled("form")({
  position: "relative",
  display: "flex",
  flexDirection: "column",
});

const ButtonContainer = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",
  marginTop: 24,
});

const NDIDFormSchema = Yup.object().shape({
  image: Yup.mixed().required("กรุณาเลือกรูปภาพ"),
});

export const NDIDForm = observer(() => {
  const formik = useFormik<any>({
    initialValues: { image: null as unknown as Blob },
    validationSchema: NDIDFormSchema,
    validateOnChange: false,
    validateOnBlur: false,

    onSubmit: async (value: any) => {
      try {
        const base64OfImage = await convertToBase64(value.image);
        applicationStore.setBase64OfImage(base64OfImage);

        await submitOnboardingFormService.submit(applicationStore.completeForm);
        applicationStore.resetApplication();
        applicationStore.nextStep();
      } catch (error) {
        console.log(error);
      }
    },
  });

  const convertToBase64 = (file: File) => {
    return new Promise((resolve) => {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);
      fileReader.onload = () => {
        resolve(fileReader.result);
      };
    });
  };

  const handleImageChange = (image: Blob) => {
    formik.setFieldValue("image", image);
  };

  return (
    <NDIDFormContainer onSubmit={formik.handleSubmit} noValidate>
      <Typography variant="subtitle1" align="center">
        ยืนยันตัวตน (NDID)
      </Typography>
      <ImageUploader
        onChange={handleImageChange}
        helperText={
          formik.errors.image || (formik.status && formik.status.image)
        }
      />
      <ButtonContainer>
        <TextButton onClick={applicationStore.previousStep}>
          ย้อนกลับ
        </TextButton>
        <AppButton type="submit" color="primary" variant="contained">
          ยืนยัน
        </AppButton>
      </ButtonContainer>
    </NDIDFormContainer>
  );
});
