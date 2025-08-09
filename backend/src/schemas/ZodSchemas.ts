import { z } from 'zod';

const arrayFrom = (schema: z.ZodTypeAny) =>
    z.union([schema, z.array(schema)])
        .transform((val) => Array.isArray(val) ? val : [val]);

export const SpecificationSchema = z.object({
    siteName: arrayFrom(z.string()).optional(),
    sensorName: arrayFrom(z.string()).optional(),
    dataInicio: z.date().optional(),
    dataFim: z.date().optional(),
    limite: z.number().int().positive().optional()
}).strict();

export type SpecificationType = z.infer<typeof SpecificationSchema>;