// Middleware to check if user is admin
const adminAuth = (req, res, next) => {
	if (!req.user || req.user.role !== 'admin') {
		return res.status(403).json({ error: 'Admin access required' });
	}
	next();
};

export default adminAuth;
