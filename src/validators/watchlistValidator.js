import { z } from 'zod';

const addToWatchlistSchema = z.object({
    movieId: z.string().uuid(),
    status: z.enum([ "PLANNED", "WATCHING", "COMPLETED", "DROPPED" ], {
        error: () => ({
            message: "Status must be one of: PLANNED, WATCHING, COMPLETED, DROPPED"
        })
    }).optional(),
    rating: z.coerce
    .number()
    .int("Rating must be in integer")
    .min(1, "Rating must be between 1 and 10")
    .max(10, "Rating must be between 1 and 10")
    .optional(),
    notes: z.string().optional()
})

// Update schema 
const updateWatchlistSchema = z.object({
    status: z.enum(['planning', 'watching', 'completed', 'dropped']).optional(),
    rating: z.number()
        .min(0, "Rating cannot be less than 0")
        .max(10, "Rating cannot exceed 10")
        .optional(),
    notes: z.string()
        .max(1000, "Notes cannot exceed 1000 characters")
        .optional(),
}).refine(data => {
    return Object.keys(data).length > 0;
}, {
    message: "At least one field must be provided for update",
});


export { 
    addToWatchlistSchema, 
    updateWatchlistSchema 
}

