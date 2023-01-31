import {
  alphabetEnRegex,
  alphabetThRegex,
  emailRegex,
  idNumberRegex,
  mobileNoRegex,
} from "@/constants/regex";
import { Applicant } from "@/models/applicant";
import { applicationStore } from "@/stores/applicationStore";
import { getFieldProps } from "@/utils/getFieldProps";
import { AppButton, AppTextField } from "@/views/components";
import { Grid, styled, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useFormik } from "formik";
import { observer } from "mobx-react";
import * as Yup from "yup";

const ApplicantFormContainer = styled("form")({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  overflow: "auto",
});

const ButtonContainer = styled("div")({
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "baseline",
  marginTop: 24,
  marginBottom: 8,
});

const applicantFormSchema = Yup.object().shape({
  idNumber: Yup.string()
    .matches(idNumberRegex, "รูปแบบหมายเลขบัตรประชาชนไม่ถูกต้อง")
    .required("กรุณากรอกหมายเลขบัตรประชาชน"),
  firstNameEn: Yup.string()
    .matches(alphabetEnRegex, "กรุณากรอกเป็นภาษาอังกฤษเท่านั้น")
    .required("กรุณากรอกชื่อภาษาอังกฤษ"),
  lastNameEn: Yup.string()
    .matches(alphabetEnRegex, "กรุณากรอกเป็นภาษาอังกฤษเท่านั้น")
    .required("กรุณากรอกนามสกุลภาษาอังกฤษ"),
  firstNameTh: Yup.string()
    .matches(alphabetThRegex, "กรุณากรอกเป็นภาษาไทยเท่านั้น")
    .required("กรุณากรอกชื่อภาษาไทย"),
  lastNameTh: Yup.string()
    .matches(alphabetThRegex, "กรุณากรอกเป็นภาษาไทยเท่านั้น")
    .required("กรุณากรอกนามสกุลภาษาไทย"),
  birthDate: Yup.string().required("กรุณาเลือกวันเกิด"),
  mobileNo: Yup.string()
    .matches(mobileNoRegex, "รูปแบบหมายเลขโทรศัพท์มือถือไม่ถูกต้อง")
    .required("กรุณากรอกหมายเลขโทรศัพท์มือถือ"),
  email: Yup.string()
    .matches(emailRegex, "รูปแบบอีเมลไม่ถูกต้อง")
    .email("รูปแบบอีเมลไม่ถูกต้อง")
    .required("กรุณากรอกอีเมล"),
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
      applicationStore.setApplicant(value);
      applicationStore.setIdNumber(value.idNumber);
      applicationStore.nextStep();
    },
  });

  return (
    <ApplicantFormContainer onSubmit={formik.handleSubmit} noValidate>
      <Typography variant="subtitle1">ข้อมูลผู้ขอใช้บริการ</Typography>
      <AppTextField
        {...getFieldProps(formik, "idNumber")}
        label="เลขบัตรประชาชน"
        inputProps={{ maxLength: 13 }}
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
      <ButtonContainer>
        <AppButton
          type="submit"
          color="primary"
          variant="contained"
          endIcon={<ArrowForwardIcon />}
        >
          ถัดไป
        </AppButton>
      </ButtonContainer>
    </ApplicantFormContainer>
  );
});
