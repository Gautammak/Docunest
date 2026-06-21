const fs = require("fs");
const Joi = require("joi");
const {
  DOCUMENT_CATEGORIES,
  DOCUMENT_STATUSES,
} = require("../models/Document");

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required().messages({
    "string.empty": "Name is required",
    "string.min": "Name must be at least 2 characters",
    "string.max": "Name cannot exceed 50 characters",
  }),
  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email",
    "string.empty": "Email is required",
  }),
  password: Joi.string().min(6).required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 6 characters",
  }),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email",
    "string.empty": "Email is required",
  }),
  password: Joi.string().required().messages({
    "string.empty": "Password is required",
  }),
});

const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email",
    "string.empty": "Email is required",
  }),
});

const verifyOtpSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email",
    "string.empty": "Email is required",
  }),
  otp: Joi.string().pattern(/^[0-9]{6}$/).required().messages({
    "string.empty": "OTP is required",
    "string.pattern.base": "OTP must be a 6-digit number",
  }),
});

const resetPasswordSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email",
    "string.empty": "Email is required",
  }),
  otp: Joi.string().pattern(/^[0-9]{6}$/).required().messages({
    "string.empty": "OTP is required",
    "string.pattern.base": "OTP must be a 6-digit number",
  }),
  oldPassword: Joi.string().required().messages({
    "string.empty": "Current password is required",
  }),
  password: Joi.string()
    .min(8)
    .pattern(/[A-Z]/)
    .pattern(/[a-z]/)
    .pattern(/[0-9]/)
    .pattern(/[!@#$%^&*]/)
    .required()
    .messages({
      "string.empty": "New password is required",
      "string.min": "New password must be at least 8 characters",
      "string.pattern.base":
        "New password must include uppercase, lowercase, number and special character",
    }),
});

const changePasswordSchema = Joi.object({
  oldPassword: Joi.string().required().messages({
    "string.empty": "Current password is required",
  }),
  password: Joi.string()
    .min(8)
    .pattern(/[A-Z]/)
    .pattern(/[a-z]/)
    .pattern(/[0-9]/)
    .pattern(/[!@#$%^&*]/)
    .required()
    .messages({
      "string.empty": "New password is required",
      "string.min": "New password must be at least 8 characters",
      "string.pattern.base":
        "New password must include uppercase, lowercase, number and special character",
    }),
});

const baseDocumentFields = {
  title: Joi.string().trim().min(3).max(120).required().messages({
    "string.empty": "Title is required",
    "string.min": "Title must be at least 3 characters",
    "string.max": "Title cannot exceed 120 characters",
  }),
  category: Joi.string()
    .valid(...DOCUMENT_CATEGORIES)
    .required()
    .messages({
      "any.only": "Please select a valid category",
      "string.empty": "Category is required",
    }),
  status: Joi.string()
    .valid(...DOCUMENT_STATUSES)
    .default("draft")
    .messages({
      "any.only": "Please select a valid status",
    }),
  content: Joi.string().trim().min(10).max(20000).required().messages({
    "string.empty": "Content is required",
    "string.min": "Content must be at least 10 characters",
    "string.max": "Content cannot exceed 20000 characters",
  }),
  imageUrl: Joi.string().allow("").max(7500000).messages({
    "string.max": "Image is too large",
  }),
  fileUrl: Joi.string().allow("").max(15000000).messages({
    "string.max": "Attachment is too large",
  }),
  fileName: Joi.string().trim().allow("").max(255).messages({
    "string.max": "Attachment name cannot exceed 255 characters",
  }),
};

const createDocumentSchema = Joi.object(baseDocumentFields);

const updateDocumentSchema = Joi.object({
  ...baseDocumentFields,
  title: baseDocumentFields.title.optional(),
  category: baseDocumentFields.category.optional(),
  content: baseDocumentFields.content.optional(),
  status: baseDocumentFields.status.optional(),
}).min(1);

const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      Object.values(req.files || {})
        .flat()
        .forEach((file) => {
          if (file?.path) {
            fs.promises.unlink(file.path).catch(() => {});
          }
        });

      const errors = error.details.map((detail) => ({
        field: detail.path[0],
        message: detail.message,
      }));
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
    }

    req.body = value;
    next();
  };
};

module.exports = {
  validateRequest,
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  verifyOtpSchema,
  resetPasswordSchema,
  changePasswordSchema,
  createDocumentSchema,
  updateDocumentSchema,
};
