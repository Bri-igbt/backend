import { prisma } from '../configs.js/db.js'
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/generateToken.js';

// User registration controller
const register = async (req, res) => {
    const { name, email, password } = req.body;

    // Check if the user already exists
    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        return res
        .status(400)
        .json({ error: 'User already exists' });
    }

    //Hash the password (in a real application, use bcrypt or similar)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create the new user
    const newUser = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword
        }
    });

    // Generate JWT token
    const token = generateToken(newUser.id, res);

    res.status(201).json({
        status: 'success',
        data: {
            id: newUser.id,
            name: name,
            email: email,
        },
        token: token
    })

};

// User login controller
const login = async (req, res) => {
    const { email, password } = req.body;

    // Find the user by email
    const user = await prisma.user.findUnique({
        where: { email }
    })

    if (!user) {
        return res
        .status(401)
        .json({ error: 'Invalid email or password' });
    }

    // Verify the password 
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res
        .status(401)
        .json({ error: 'Invalid email or password' });
    }

    // Generate JWT token 
    const token = generateToken(user.id, res);

    res.status(200).json({
        status: 'success',
        data: {
            id: user.id,
            email: user.email,
        },
        token: token
    });
};

// User logout controller 
const logout = async (req, res) => {
    res.clearCookie('token','', {
        httpOnly: true,
        expires: new Date(0),
    });
    res.status(200).json({
        status: 'success',
        message: 'User logged out successfully'
    })
}

export { 
    register,
    login,
    logout,
};