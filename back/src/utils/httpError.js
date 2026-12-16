import { logger } from "./logger.js";

export const httpError = (status, message) => {
  const error = new Error(message);
  error.status = status;
  return error;
};