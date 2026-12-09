const error_handler = (err, req, res, next) => {

    console.error("ERROR:", err);

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: `Invalid ${err.path}: ${err.value}`
        });
    }

    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map(
            (val) => val.message
        );

        return res.status(400).json({
            success: false,
            message: messages.join(", ")
        });
    }

    const statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
        success: false,
        message: err.message || "Internal server error."
    });
};

module.exports = { error_handler };