import { Applicant } from "@/models/applicant";
import { applicationStore } from "@/stores/applicationStore";
import { getFieldProps } from "@/utils/getFieldProps";
import { AppButton, AppTextField } from "@/views/components";
import { Grid, styled, Typography } from "@mui/material";
import { useFormik } from "formik";
import { observer } from "mobx-react";
import * as Yup from "yup";

const ApplicantFormContainer = styled("form")({
  position: "relative",
  display: "flex",
  flexDirection: "column",
});

const applicantFormSchema = Yup.object().shape({
  idNumber: Yup.string(),
  firstNameEn: Yup.string(),
  lastNameEn: Yup.string(),
  firstNameTh: Yup.string(),
  lastNameTh: Yup.string(),
  birthDate: Yup.string(),
  mobileNo: Yup.string(),
  email: Yup.string(),
});

const GridContainer = styled(Grid)({});

const GridItem = styled(Grid)({});

export const ApplicantForm = observer(() => {
  const formik = useFormik<Applicant>({
    initialValues: applicationStore.applicant,
    validationSchema: applicantFormSchema,
    validateOnChange: false,
    validateOnBlur: false,

    onSubmit: async (value: Applicant) => {
      applicationStore.nextStep();
    },
  });

  return (
    <ApplicantFormContainer onSubmit={formik.handleSubmit} noValidate>
      <Typography variant="subtitle1">ข้อมูลผู้ขอใช้บริการ</Typography>
      <AppTextField
        {...getFieldProps(formik, "idNumber")}
        label="เลขบัตรประชาชน"
      />
      <GridContainer container spacing={2}>
        <GridItem item xs={6}>
          <AppTextField
            {...getFieldProps(formik, "firstNameEn")}
            label="First name"
          />
        </GridItem>
        <GridItem item xs={6}>
          <AppTextField
            {...getFieldProps(formik, "lastNameEn")}
            label="Last name"
          />
        </GridItem>
      </GridContainer>
      <GridContainer container spacing={2}>
        <GridItem item xs={6}>
          <AppTextField
            {...getFieldProps(formik, "firstNameTh")}
            label="ชื่อ"
          />
        </GridItem>
        <GridItem item xs={6}>
          <AppTextField
            {...getFieldProps(formik, "lastNameTh")}
            label="นามสกุล"
          />
        </GridItem>
      </GridContainer>
      <AppTextField
        {...getFieldProps(formik, "birthDate")}
        type="date"
        label="วันเกิด"
      />
      <AppTextField
        {...getFieldProps(formik, "mobileNo")}
        label="หมายเลขโทรศัพท์มือถือ"
      />
      <AppTextField {...getFieldProps(formik, "email")} label="อีเมล" />
      <AppButton type="submit" color="primary" variant="contained">
        ถัดไป
      </AppButton>
    </ApplicantFormContainer>
  );
});
