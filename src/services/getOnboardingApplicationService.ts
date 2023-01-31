import { axiosRequest } from "@/lib/axiosRequest";

class GetOnboardingApplicationService {
  constructor() {}

  async get(idNumber: string) {
    return await (
      await axiosRequest.get(`/v1/customers/${idNumber}`)
    ).data;
  }
}

export const getOnboardingApplicationService =
  new GetOnboardingApplicationService();
