import { Applicant } from "@/models/applicant";
import { action, computed, makeObservable, observable } from "mobx";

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
  idNumber: string = "";

  @observable
  base64OfImage: any;

  @observable
  currentStep = 0;

  constructor() {
    makeObservable(this);
  }

  @action
  setApplicant = (data: Partial<Applicant>) => {
    this.applicant = { ...this.applicant, ...data };
  };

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

  @action
  setIdNumber = (idNumber: string) => {
    this.idNumber = idNumber;
  };

  @action
  setBase64OfImage = (base64OfImage: any) => {
    this.base64OfImage = base64OfImage;
  };

  @computed
  get completeForm() {
    return {
      ...this.applicant,
      imageEncoded: this.base64OfImage,
    };
  }

  @action
  resetApplication = () => {
    this.applicant = { ...initialApplicant };
    this.base64OfImage = "";
  };

  @action
  toFirstStep = () => {
    this.resetApplication();
    this.currentStep = 0;
  };
}

export const applicationStore = new ApplicationStore();
