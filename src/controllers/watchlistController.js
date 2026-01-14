import { prisma } from "../configs.js/db.js";

const addToWatchlist = async (req, res) => {
    const { status, movieId, rating, notes } = req.body;

    // Verify movie exist 
    const movie = await prisma.movie.findUnique({
        where: { id: movieId }
    });

    if (!movie) {
        return res
        .status(404)
        .json({ error: "Movie not found" });
    }

    // Check if already in watchlist
    const  existingInWatchlist = await prisma.watchlistItem.findUnique({
        where: { 
            userId_movieId: {
            userId: req.user.id,
            movieId: movieId
        } }
    });

    if (existingInWatchlist) {
        return res
        .status(400)
        .json({ error: "Movie already in watchlist" });
    }

    const watchlistItem = await prisma.watchlistItem.create({
        data: {
            userId: req.user.id,
            movieId,
            status: status || 'PLANNED',
            rating,
            notes
        }
    }); 

    res.status(200).json({
        status: "success",
        data: { watchlistItem } 
    })
}

const removeFromWatchlist = async (req, res) => {
    // Find watchlist item and verify ownership
    const watchListItem = await prisma.watchlistItem.findUnique({
        where: { id: req.params.id }
    })

    if (!watchListItem) {
        res.status(404).json({ error: "Watchlist item not found" });
    }

    // Ensure only the user can delete
    if (watchListItem.userId !== req.user.id) {
        return res.status(403).json({ error: "Unauthorized" });
    }

    await prisma.watchlistItem.delete({
        where: { id: req.params.id }
    });

    res.status(200).json({
        status: "success",
        message: "Removed from watchlist"
    });
};

const updateWatchlistItem = async (req, res) => {
    const { status, rating, notes } = req.body

    // Find watchlistitem and verify ownership
    const watchListItem = await prisma.watchlistItem.findUnique({
        where: { id: req.params.id }
    })

    if(!watchListItem) {
        return res.status(404).json({ error: "Watchlist item not found" });
    }

    // Ensure only owner can update 
    if(watchListItem.userId !== req.user.id) {
        return res.status(403).json({ error: "Unauthorized"})
    }

    const updateData = {};

    if (status !== undefined) updateData.status = status;
    if (rating !== undefined) updateData.rating = rating;
    if (notes !== undefined) updateData.notes = notes;

    const updatedItem = await prisma.watchlistItem.update({
        where: { id: req.params.id },
        data: updateData
    });

    res.status(200).json({
        status: "success",
        message: "Watchlist Updated",
        data: updatedItem
    });

};

export { 
    addToWatchlist, 
    removeFromWatchlist, 
    updateWatchlistItem 
};