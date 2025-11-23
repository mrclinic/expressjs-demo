// src/utils/paginate.js

/**
 * Send a standardized paginated response
 * @param {Object} res - Express response object
 * @param {Array} data - Array of items for the current page
 * @param {Number} totalItems - Total number of items matching the filter
 * @param {Number} page - Current page number
 * @param {Number} limit - Items per page
 */
export const sendPaginatedResponse = (res, data, totalItems, page = 1, limit = 10) => {
    res.status(200).json({
        status: "success",
        results: data.length,
        page,
        totalPages: totalItems ? Math.ceil(totalItems / limit) : 0,
        totalTasks: totalItems,
        data
    });
};
