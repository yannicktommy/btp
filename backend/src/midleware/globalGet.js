const globalGetMiddleware = (req, res, next) => {
    if (req.method === "GET" && !req.params.id) {
        const page = Math.max(parseInt(req.query?.page) || 1, 1);
        const limit = Math.max(parseInt(req.query?.limit) || parseInt(process?.env?.PAGINATION_MAX_ROWS) || 10, 1);

        const offset = (page - 1) * limit

        req.pagination = {limit, page}
       
    }

    next();
};

export default globalGetMiddleware;