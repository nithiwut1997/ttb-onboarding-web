import { Applicant } from "./applicant";

export type Application = {
  imageEncoded: string;
} & Applicant;
