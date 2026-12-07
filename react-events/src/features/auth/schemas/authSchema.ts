import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Geen geldig emailadres."),
  password: z.string().nonempty("Wachtwoord mag niet leeg zijn."),
});

export type LoginSchema = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    email: z.email(),
    password: z.string().min(8),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    error: "Wachtwoorden moeten overeen komen",
  });
