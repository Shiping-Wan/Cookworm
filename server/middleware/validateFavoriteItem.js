// Make sure content type and content ID are in correct format
const validateFavoriteItem = (req, res, next) => {
    try {
        const contentType = req.body.contentType || req.params.contentType;
        const contentID = Number(req.body.contentID || req.params.contentID);

        if (contentType !== "recipe" && contentType !== "text") {
            return res.status(400).json({error: "Invalid content type!"});
        }

        if (Number.isNaN(contentID)) {
            return res.status(400).json({error: "Invalid contentID!"});
        }

        req.item = {
            contentType,
            contentID
        };
        next();
    } catch (err) {
        next(err);
    }
};


module.exports = { validateFavoriteItem };
