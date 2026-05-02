import { Response, Request, NextFunction } from 'express';
const jwt = require('jsonwebtoken');

// Optional
export interface AuthRequest extends Request {
	user?: {
		id: string;
		role: string;
	};
}

const authMiddleware = async (
	req: AuthRequest,
	res: Response,
	next: NextFunction,
) => {
	try {
		// Token get from Header
		const authHeader = req.headers.authorization;

		console.log('authHeader: ', req.headers)

		if (!authHeader || !authHeader.startsWith('Bearer ')) {
			return res.status(404).json({
				success: false,
				message: 'No token provided',
			});
		}

		const token = authHeader?.split(' ')[1];

		console.log('Token: ', token);

		// Verify Token
		const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
			id: string;
			role: string;
		};

		// Attach user to Request
		req.user = {
			id: decoded.id,
			role: decoded.role,
		};

		next();
	} catch (error) {
		res.status(404).json({
			success: false,
			message: 'Invalid or expired token',
		});
	}
};

module.exports = authMiddleware;
