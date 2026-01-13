import { z } from "zod";

export const providerSchema = z.object({
  bucketName: z.string()
    .nonempty('The field can\'t be empty')
    .min(5, 'The field must be longer than 4 characters')
    .regex(/^[^\d]+$/, 'The field must not contain digits'),
  regionName: z.string().optional(),
  path: z.string().optional(),
  accessKeyId: z.string()
    .nonempty('The field can\'t be empty')
    .min(5, 'The field must be longer than 4 characters')
    .regex(/^[a-zA-Z0-9]+$/, 'The field must contain only letters and digits'),
  secretAccessKey: z.string()
    .nonempty('The field can\'t be empty')
    .min(7, 'The field must be longer than 6 characters')
    .regex(/[a-z]/, 'The field must contain at least one lowercase letter')
    .regex(/[A-Z]/, 'The field must contain at least one uppercase letter')
    .regex(/\d/, 'The field must contain at least one digit')
    .regex(/[^a-zA-Z0-9]/, 'The field must contain at least one special character'),
})

export type ProviderFormType = z.infer<typeof providerSchema>