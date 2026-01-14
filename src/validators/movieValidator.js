import { z } from 'zod';

export const createMovieSchema = z.object({
    title: z.string({
        required_error: "Title is required",
        invalid_type_error: "Title must be a string"
    })
    .min(1, "Title cannot be empty")
    .max(200, "Title cannot exceed 200 characters")
    .trim(),

    overview: z.string({
        required_error: "Overview is required",
        invalid_type_error: "Overview must be a string"
    })
    .min(10, "Overview must be at least 10 characters")
    .max(2000, "Overview cannot exceed 2000 characters")
    .trim(),

    releaseYear: z.number({
        required_error: "Release year is required",
        invalid_type_error: "Release year must be a number"
    })
    .int("Release year must be an integer")
    .min(1900, "Release year must be after 1900")
    .max(new Date().getFullYear() + 5, `Release year cannot be after ${new Date().getFullYear() + 5}`),

    genre: z.array(z.string())
        .min(1, "At least one genre is required")
        .max(10, "Cannot have more than 10 genres"),

    runtime: z.number({
        invalid_type_error: "Runtime must be a number"
    })
    .int("Runtime must be an integer")
    .min(1, "Runtime must be at least 1 minute")
    .max(600, "Runtime cannot exceed 600 minutes")
    .optional()
    .nullable(),

    posterUrl: z.string({
        invalid_type_error: "Poster URL must be a string"
    })
    .url("Please enter a valid URL for the poster")
    .optional()
    .nullable()
    .or(z.literal('')), 

    createdBy: z.string({
        required_error: "Creator ID is required",
        invalid_type_error: "Creator ID must be a string"
    })
    .uuid("Invalid creator ID format")
});

export const updateMovieSchema = z.object({
    title: z.string()
        .min(1, "Title cannot be empty")
        .max(200, "Title cannot exceed 200 characters")
        .trim()
        .optional(),

    overview: z.string()
        .min(10, "Overview must be at least 10 characters")
        .max(2000, "Overview cannot exceed 2000 characters")
        .trim()
        .optional(),

    releaseYear: z.number()
        .int("Release year must be an integer")
        .min(1900, "Release year must be after 1900")
        .max(new Date().getFullYear() + 5, `Release year cannot be after ${new Date().getFullYear() + 5}`)
        .optional(),

    genre: z.array(z.string())
        .min(1, "At least one genre is required")
        .max(10, "Cannot have more than 10 genres")
        .optional(),

    runtime: z.number()
        .int("Runtime must be an integer")
        .min(1, "Runtime must be at least 1 minute")
        .max(600, "Runtime cannot exceed 600 minutes")
        .optional()
        .nullable(),

    posterUrl: z.string()
        .url("Please enter a valid URL for the poster")
        .optional()
        .nullable()
        .or(z.literal(''))
}).refine(data => {
    return Object.keys(data).length > 0;
}, {
    message: "At least one field must be provided for update"
});
