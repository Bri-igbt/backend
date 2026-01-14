import { prisma } from "../configs.js/db.js";
import jwt from "jsonwebtoken";

// read the token from the request headers
// verify the token
export const authMiddleware = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies?.jwt) {
        token = req.cookies.jwt;
    }

    if (!token) {
        return res.status(401).json({ error: 'Not authorized, token missing' });
    }

    try {
        // Verify token and extract user ID
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
        });

        if (!user) {
            return res.status(401).json({ error: 'Not authorized, user not found' });
        }

        req.user = user; // Attach user to request object
        next();

    } catch (error) {
        console.error('Error verifying token:', error);
        return res.status(401).json({ error: 'Not authorized, token invalid' });
    }

    
    
}