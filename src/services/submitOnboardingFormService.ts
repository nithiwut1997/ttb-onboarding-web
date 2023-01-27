import { axiosRequest } from "@/lib/axiosRequest";
import { Application } from "@/models/application";

class SubmitOnboardingFormService {
  constructor() {}

  async submit(data: Application) {
    await axiosRequest.post("/v1/customers/register", data, {
      headers: { "Content-Type": "application/json" },
    });
  }
}

export const submitOnboardingFormService = new SubmitOnboardingFormService();
