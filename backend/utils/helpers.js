// Format API response
exports.successResponse = (res, statusCode, data, message = 'Success') => {
  res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

exports.errorResponse = (res, statusCode, message = 'Error', error = null) => {
  res.status(statusCode).json({
    success: false,
    message,
    error
  });
};

// Pagination helper
exports.getPagination = (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  return { offset, limit };
};

// Calculate progress percentage
exports.calculateProgress = (completedLessons, totalLessons) => {
  if (totalLessons === 0) return 0;
  return Math.round((completedLessons / totalLessons) * 100);
};
