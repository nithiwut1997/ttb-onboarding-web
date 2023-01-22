import { Applicant } from "@/models/applicant";
import { action, makeObservable, observable } from "mobx";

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
  totalStep = 3;

  @observable
  applicant: Applicant = initialApplicant;

  @observable
  currentStep = 0;

  constructor() {
    makeObservable(this);
  }

  @action
  nextStep = () => {
    if (this.currentStep < this.totalStep - 1) {
      this.currentStep++;
    }
  };

  @action
  previousStep = () => {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  };
}

export const applicationStore = new ApplicationStore();
