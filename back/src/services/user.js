import * as userModel from "../models/user.js";
import { ErrorHttp } from "../errors.js";

export const getById = async ({ id }) => {
  const user = await userModel.getById(id);
  if (!user) throw ErrorHttp(404, "User not found");
  return user;
};

export const updateById = async ({ id, style, avatar_id }) => {
  const user = await userModel.updateById(id, style, avatar_id);
  if (!user) throw ErrorHttp(404, "User not found");
  return user;
};
