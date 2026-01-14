import express from 'express';
import { 
    addToWatchlist, 
    removeFromWatchlist, 
    updateWatchlistItem,
} from '../controllers/watchlistController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { update } from 'three/examples/jsm/libs/tween.module.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { addToWatchlistSchema, updateWatchlistSchema } from '../validators/watchlistValidator.js';

const router = express.Router();
router.use(authMiddleware);

router.post('/', validateRequest(addToWatchlistSchema), addToWatchlist);
router.delete('/:id', removeFromWatchlist);
router.put('/:id', validateRequest(updateWatchlistSchema), updateWatchlistItem);
export default router;