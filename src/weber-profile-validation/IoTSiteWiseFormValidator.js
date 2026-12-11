import { ValidationError } from "../weber-profile-exception/WeberProfileError";

export class IoTSiteWiseFormValidator {
  static validateDateRange(startDate, endDate, form) {
    if (startDate > endDate) {
      return new ValidationError({
        target: form.endDate,
        message: "End date must be after start date",
      });
    }

    return { success: true };
  }
}
