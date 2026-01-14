import express from 'express';
import { 
    getMovieById, 
    getMovies, 
    getFeaturedMovies,
    getMoviesByGenre,
    searchMovies ,
    createMovie,
    updateMovie,
} from '../controllers/movieController.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { createMovieSchema, updateMovieSchema } from '../validators/movieValidator.js';

const router = express.Router();

router.get('/', getMovies);
router.get('/:id', getMovieById);
router.get('/featured', getFeaturedMovies);
router.get('/genre/:genre', getMoviesByGenre);
router.get('/search', searchMovies);
router.post('/create', validateRequest(createMovieSchema), createMovie);
router.put('/update/:id', validateRequest(updateMovieSchema), updateMovie);

export default router;