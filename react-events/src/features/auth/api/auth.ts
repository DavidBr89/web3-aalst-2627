import { expressApi } from "../../../shared/api/expressApi";
import type { LoginSchema } from "../schemas/authSchema";

export const login = async (credentials: LoginSchema) => {
  return await expressApi.post("/login", credentials);
};
