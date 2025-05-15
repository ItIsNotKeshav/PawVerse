import { z } from "zod";

export const petAdoptionSchema = z.object({
  name: z.string().min(3, {
    message: "Name is too short",
  }),
  type: z.string(),
  breed: z.string(),
  age: z.number(),
  location: z.string().min(3, {
    message: "Location is too short",
  }),
  status: z.string(),
  healthInfo: z.string(),
  details: z.string(),
  image_url: z.string(),
});
