import jwt from 'jsonwebtoken';
import statusCode from '../constants/statusCode.js';
const verifyAuthToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(statusCode?.UNAUTHORIZED).json({
            success: false,
            error: 'Unauthorized - No token or invalid format',
        });
    }
    const token = authHeader.split(' ')[1]; 
    try {
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.userId = decoded.userId;
        next();
    } catch (err) {
        console.error(err);
        return res.status(statusCode?.FORBIDDEN).json({
            success: false,
            error: 'Forbidden - Invalid token',
        });
    }
};0
export default verifyAuthToken;

