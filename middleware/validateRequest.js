const { body, validationResult } = require("express-validator");

// Validation rules for Project
const projectValidationRules = () => {
  return [
    body("title")
      .notEmpty()
      .withMessage("Title is required")
      .isString()
      .withMessage("Title must be a string")
      .trim()
      .isLength({ max: 100 })
      .withMessage("Title cannot exceed 100 characters"),

    body("description")
      .notEmpty()
      .withMessage("Description is required")
      .isString()
      .withMessage("Description must be a string")
      .trim()
      .isLength({ max: 2000 })
      .withMessage("Description cannot exceed 2000 characters"),

    body("technologies")
      .optional()
      .isArray()
      .withMessage("Technologies must be an array"),

    body("githubUrl")
      .optional()
      .isString()
      .withMessage("GitHub URL must be a string"),

    body("liveUrl")
      .optional()
      .isString()
      .withMessage("Live URL must be a string"),

    body("imageUrl")
      .optional()
      .isString()
      .withMessage("Image URL must be a string"),

    body("date")
      .optional()
      .isISO8601()
      .withMessage("Date must be a valid ISO 8601 date"),
  ];
};

// Validation rules for Experience
const experienceValidationRules = () => {
  return [
    body("title")
      .notEmpty()
      .withMessage("Title is required")
      .isString()
      .withMessage("Title must be a string")
      .trim()
      .isLength({ max: 100 })
      .withMessage("Title cannot exceed 100 characters"),

    body("company")
      .notEmpty()
      .withMessage("Company is required")
      .isString()
      .withMessage("Company must be a string")
      .trim()
      .isLength({ max: 100 })
      .withMessage("Company name cannot exceed 100 characters"),

    body("description")
      .notEmpty()
      .withMessage("Description is required")
      .isString()
      .withMessage("Description must be a string")
      .trim()
      .isLength({ max: 2000 })
      .withMessage("Description cannot exceed 2000 characters"),

    body("location")
      .optional()
      .isString()
      .withMessage("Location must be a string"),

    body("from")
      .notEmpty()
      .withMessage("Start date is required")
      .isISO8601()
      .withMessage("Start date must be a valid ISO 8601 date"),

    body("to")
      .optional({ values: "null" })
      .isISO8601()
      .withMessage("End date must be a valid ISO 8601 date"),

    body("current")
      .optional()
      .isBoolean()
      .withMessage("Current must be a boolean"),
  ];
};

// Middleware to check validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

module.exports = {
  projectValidationRules,
  experienceValidationRules,
  validate,
};
