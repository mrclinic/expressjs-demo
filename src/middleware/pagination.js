// src/middleware/pagination.js
export const pagination = (defaultLimit = 10, maxLimit = 100) => {
    return (req, res, next) => {
        const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
        const limit = Math.min(
            Math.max(parseInt(req.query.limit, 10) || defaultLimit, 1),
            maxLimit
        );
        const skip = (page - 1) * limit;

        req.pagination = { page, limit, skip };
        next();
    };
};
