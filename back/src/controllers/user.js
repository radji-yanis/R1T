import * as z from "zod";
import * as userService from "../services/user.js";
import { ErrorHttp } from "../errors.js";

const UserIdSchema = z.object({
  id: z.coerce.number().positive(),
});

export const getById = async (req, res) => {
  const parsed = UserIdSchema.safeParse({
    id: req.params.id,
  });
  if (!parsed.success) throw new ErrorHttp(422, "Données invalides.");

  const user = await userService.getById(parsed.data);
  res.status(200).json(user);
};

const VALID_STYLES = [
  "renard_surfaces",
  "magicien",
  "muraille",
  "dernier_rempart",
  "artificier",
];
const UserSchema = z.object({
  id: z.coerce.number().positive(),
  style: z.enum(VALID_STYLES),
  avatar_id: z.coerce.number().int().min(1).max(30),
});

export const updateById = async (req, res) => {
  const parsed = UserSchema.safeParse({
    id: req.params.id,
    style: req.body.style,
    avatar_id: req.body.avatar_id,
  });
  if (!parsed.success) throw new ErrorHttp(422, "Données invalides.");

  const user = await userService.updateById(parsed.data);
  res.status(200).json(user);
};
