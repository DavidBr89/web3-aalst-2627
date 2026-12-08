import { z } from "zod";

export const eventParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const eventQuerySchema = z.object({
  search: z.string().trim().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});

export const createEventSchema = z
  .object({
    title: z.string().trim().min(2).max(100),
    startsAt: z.iso
      .datetime({ offset: true })
      .transform((value) => new Date(value))
      .optional(),
    capacity: z.number().int().positive(),
    availableSeats: z.number().int().nonnegative().nullish(),
  })
  .refine(
    (data) =>
      data.availableSeats == null || data.availableSeats <= data.capacity,
    {
      message: "Available seats cannot exceed capacity",
      path: ["availableSeats"],
    },
  );

export const updateEventSchema = createEventSchema.partial();

export type EventParams = z.infer<typeof eventParamsSchema>;
export type EventQuery = z.infer<typeof eventQuerySchema>;
export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
