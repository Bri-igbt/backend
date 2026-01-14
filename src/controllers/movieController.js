import { prisma } from '../configs.js/db.js';

// Get all movies
const getMovies = async (req, res) => {
    try {
        // Basic pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        // Get movies with pagination
        const movies = await prisma.movie.findMany({
            skip,
            take: limit,
            orderBy: {
                createdAt: 'desc'
            },
            select: {
                id: true,
                title: true,
                overview: true,
                releaseYear: true,
                genre: true,
                runtime: true,
                posterUrl: true,
                createdAt: true
            }
        });

        // Get total count
        const total = await prisma.movie.count();
        const totalPages = Math.ceil(total / limit);

        // Success response
        res.status(200).json({
            status: 'success',
            message: 'Movies retrieved successfully',
            data: movies,
            pagination: {
                currentPage: page,
                limit: limit,
                totalItems: total,
                totalPages: totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            }
        });

    } catch (error) {
        console.error('Error fetching movies:', error);
        res.status(500).json({
            status: 'error',
            error: 'Failed to fetch movies'
        });
    }
};

// Get single movie by ID
const getMovieById = async (req, res) => {
    try {
        const { id } = req.params;

        const movie = await prisma.movie.findUnique({
            where: { id },
            include: {
                creator: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                },
                watchlistItems: {
                    where: req.user ? { userId: req.user.id } : undefined,
                    select: {
                        status: true,
                        rating: true
                    },
                    take: 1
                }
            }
        });

        if (!movie) {
            return res.status(404).json({
                status: 'error',
                error: 'Movie not found'
            });
        }

        res.status(200).json({
            status: 'success',
            data: {
                ...movie,
                watchlistInfo: movie.watchlistItems[0] || null,
                watchlistItems: undefined // Remove the array from response
            }
        });

    } catch (error) {
        console.error('Error in getMovieById:', error);
        res.status(500).json({
            status: 'error',
            error: 'Failed to fetch movie'
        });
    }
};

// Get featured movies (most recent)
const getFeaturedMovies = async (req, res) => {
    try {
        const movies = await prisma.movie.findMany({
            take: 10,
            orderBy: { createdAt: 'desc' },
            where: { posterUrl: { not: null } },
            select: {
                id: true,
                title: true,
                overview: true,
                releaseYear: true,
                genre: true,
                posterUrl: true
            }
        });

        res.status(200).json({
            status: 'success',
            data: movies
        });

    } catch (error) {
        console.error('Error in getFeaturedMovies:', error);
        res.status(500).json({
            status: 'error',
            error: 'Failed to fetch featured movies'
        });
    }
};

// Get movies by genre
const getMoviesByGenre = async (req, res) => {
    try {
        const { genre } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        const movies = await prisma.movie.findMany({
            where: { genre: { has: genre } },
            skip,
            take: limit,
            orderBy: { releaseYear: 'desc' },
            select: {
                id: true,
                title: true,
                overview: true,
                releaseYear: true,
                genre: true,
                posterUrl: true
            }
        });

        const total = await prisma.movie.count({
            where: { genre: { has: genre } }
        });
        const totalPages = Math.ceil(total / limit);

        res.status(200).json({
            status: 'success',
            data: movies,
            pagination: {
                page,
                limit,
                total,
                totalPages
            }
        });

    } catch (error) {
        console.error('Error in getMoviesByGenre:', error);
        res.status(500).json({
            status: 'error',
            error: 'Failed to fetch movies by genre'
        });
    }
};

// Search movies
const searchMovies = async (req, res) => {
    try {
        const { q } = req.query;

        if (!q || q.trim().length < 2) {
            return res.status(400).json({
                status: 'error',
                error: 'Search query must be at least 2 characters'
            });
        }

        const movies = await prisma.movie.findMany({
            where: {
                title: { contains: q, mode: 'insensitive' }
            },
            take: 20,
            select: {
                id: true,
                title: true,
                overview: true,
                releaseYear: true,
                genre: true,
                posterUrl: true
            }
        });

        res.status(200).json({
            status: 'success',
            data: movies
        });

    } catch (error) {
        console.error('Error in searchMovies:', error);
        res.status(500).json({
            status: 'error',
            error: 'Failed to search movies'
        });
    }
};

// Create a new movie
const createMovie = async (req, res) => {
    try {
        const { title, overview, releaseYear, genre, runtime, posterUrl, createdBy } = req.body;

        // Basic validation
        if (!title || !title.trim()) {
            return res.status(400).json({
                status: 'error',
                error: 'Title is required'
            });
        }

        if (!overview || overview.length < 10) {
            return res.status(400).json({
                status: 'error',
                error: 'Overview must be at least 10 characters'
            });
        }

        if (!releaseYear || isNaN(releaseYear) || releaseYear < 1900) {
            return res.status(400).json({
                status: 'error',
                error: 'Valid release year is required (after 1900)'
            });
        }

        if (!genre || !Array.isArray(genre) || genre.length === 0) {
            return res.status(400).json({
                status: 'error',
                error: 'At least one genre is required'
            });
        }

        if (!createdBy) {
            return res.status(400).json({
                status: 'error',
                error: 'Creator ID is required'
            });
        }

        // Create the movie
        const newMovie = await prisma.movie.create({
            data: {
                title: title.trim(),
                overview: overview.trim(),
                releaseYear: parseInt(releaseYear),
                genre: genre,
                runtime: runtime ? parseInt(runtime) : null,
                posterUrl: posterUrl || null,
                createdBy: createdBy
            }
        });

        res.status(201).json({
            status: 'success',
            message: 'Movie created successfully',
            data: newMovie
        });

    } catch (error) {
        console.error('Create movie error:', error);
        
        // Handle duplicate movie error
        if (error.code === 'P2002') {
            return res.status(409).json({
                status: 'error',
                error: 'A movie with this title and year already exists'
            });
        }

        res.status(500).json({
            status: 'error',
            error: 'Failed to create movie'
        });
    }
};

const updateMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        // Check if movie exists
        const existingMovie = await prisma.movie.findUnique({
            where: { id }
        });

        if (!existingMovie) {
            return res.status(404).json({
                status: 'error',
                error: 'Movie not found'
            });
        }

        // Parse numeric fields if provided
        if (updateData.releaseYear) {
            updateData.releaseYear = parseInt(updateData.releaseYear);
        }
        if (updateData.runtime !== undefined) {
            updateData.runtime = updateData.runtime ? parseInt(updateData.runtime) : null;
        }

        // Ensure genre is an array if provided
        if (updateData.genre && !Array.isArray(updateData.genre)) {
            return res.status(400).json({
                status: 'error',
                error: 'Genre must be an array'
            });
        }

        // Update the movie
        const updatedMovie = await prisma.movie.update({
            where: { id },
            data: updateData
        });

        res.status(200).json({
            status: 'success',
            message: 'Movie updated successfully',
            data: updatedMovie
        });

    } catch (error) {
        console.error('Update movie error:', error);
        
        if (error.code === 'P2025') {
            return res.status(404).json({
                status: 'error',
                error: 'Movie not found'
            });
        }

        res.status(500).json({
            status: 'error',
            error: 'Failed to update movie'
        });
    }
};

export { 
    getMovies, 
    getMovieById, 
    getFeaturedMovies, 
    getMoviesByGenre, 
    searchMovies,
    createMovie, 
    updateMovie
}; 