const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((error) => {
      console.error("Error in asyncHandler:", error);
      res.status(500).json({
        message: "Internal Server Error",
        error: error.message || "An unexpected error occurred",
      });
      next(error);
    });
  };
};

export default asyncHandler;
