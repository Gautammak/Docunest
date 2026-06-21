/**
 * Reusable validation utilities for form fields
 */
export const validators = {
    /**
     * Validate email format
     */
    email: (email = '') => {
        const trimmed = email.trim();
        if (!trimmed) {
            return { valid: false, error: 'Email is required' };
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmed)) {
            return { valid: false, error: 'Please provide a valid email' };
        }
        return { valid: true };
    },
    requiredPassword: (password, label = 'Password') => {
        if (!password) {
            return { valid: false, error: `${label} is required` };
        }
        return { valid: true };
    },
    strongPassword: (password, label = 'Password') => {
        if (!password) {
            return { valid: false, error: `${label} is required` };
        }
        if (password.length < 8) {
            return { valid: false, error: `${label} must be at least 8 characters` };
        }
        if (!validators.hasUpperCase(password)) {
            return { valid: false, error: `${label} must contain an uppercase letter` };
        }
        if (!validators.hasLowerCase(password)) {
            return { valid: false, error: `${label} must contain a lowercase letter` };
        }
        if (!validators.hasNumber(password)) {
            return { valid: false, error: `${label} must contain a number` };
        }
        if (!validators.hasSpecialChar(password)) {
            return { valid: false, error: `${label} must contain a special character (!@#$%^&*)` };
        }
        return { valid: true };
    },
    /**
     * Validate confirm password matches
     */
    confirmPassword: (password, confirm) => {
        if (!confirm) {
            return { valid: false, error: 'Please confirm your password' };
        }
        if (password !== confirm) {
            return { valid: false, error: 'Passwords do not match' };
        }
        return { valid: true };
    },
    /**
     * Check if password contains uppercase letter
     */
    hasUpperCase: (password) => /[A-Z]/.test(password),
    /**
     * Check if password contains lowercase letter
     */
    hasLowerCase: (password) => /[a-z]/.test(password),
    /**
     * Check if password contains number
     */
    hasNumber: (password) => /[0-9]/.test(password),
    /**
     * Check if password contains special character
     */
    hasSpecialChar: (password) => /[!@#$%^&*]/.test(password),
    otp: (otp) => {
        if (!otp?.trim()) {
            return { valid: false, error: 'OTP is required' };
        }
        if (!/^[0-9]{6}$/.test(otp)) {
            return { valid: false, error: 'OTP must be a 6-digit number' };
        }
        return { valid: true };
    },
};
