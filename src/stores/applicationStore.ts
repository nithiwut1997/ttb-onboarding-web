import { Applicant } from "@/models/applicant";
import { observable } from "mobx";

const initialApplicant: Applicant = {
  idNumber: "",
  firstNameEn: "",
  lastNameEn: "",
  firstNameTh: "",
  lastNameTh: "",
  birthDate: "",
  mobileNo: "",
  email: "",
};

export class ApplicationStore {
  @observable
  applicant: Applicant = initialApplicant;
}

export const applicationStore = new ApplicationStore();
