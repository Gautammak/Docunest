import { validators } from './validators';

export const validateLoginForm = (email, password) => {
    const errors = {};
    const emailValidation = validators.email(email);
    if (!emailValidation.valid) {
        errors.email = emailValidation.error;
    }
    const passwordValidation = validators.requiredPassword(password);
    if (!passwordValidation.valid) {
        errors.password = passwordValidation.error;
    }
    return {
        valid: Object.keys(errors).length === 0,
        errors,
    };
};

export const validateEmailForm = (email) => {
    const emailValidation = validators.email(email);
    return {
        valid: emailValidation.valid,
        error: emailValidation.error || '',
    };
};

export const validateOtpForm = (otp) => {
    const otpValidation = validators.otp(otp);
    return {
        valid: otpValidation.valid,
        error: otpValidation.error || '',
    };
};

export const getPasswordStrength = (password = '') => {
    const messages = [
        { text: 'At least 8 characters', valid: password.length >= 8 },
        { text: 'One uppercase letter', valid: validators.hasUpperCase(password) },
        { text: 'One lowercase letter', valid: validators.hasLowerCase(password) },
        { text: 'One number', valid: validators.hasNumber(password) },
        { text: 'One special character (!@#$%^&*)', valid: validators.hasSpecialChar(password) },
    ];

    return {
        score: messages.filter((message) => message.valid).length,
        messages,
    };
};

export const validateResetPasswordForm = ({
    oldPassword = '',
    newPassword = '',
    confirmPassword = '',
} = {}) => {
    const errors = {};

    const oldPasswordValidation = validators.requiredPassword(oldPassword, 'Current password');
    if (!oldPasswordValidation.valid) {
        errors.oldPassword = oldPasswordValidation.error;
    }

    const newPasswordValidation = validators.strongPassword(newPassword, 'New password');
    if (!newPasswordValidation.valid) {
        errors.newPassword = newPasswordValidation.error;
    }

    const confirmPasswordValidation = validators.confirmPassword(newPassword, confirmPassword);
    if (!confirmPasswordValidation.valid) {
        errors.confirmPassword = confirmPasswordValidation.error;
    }

    if (oldPassword && newPassword && oldPassword === newPassword) {
        errors.newPassword = 'New password must be different from current password';
    }

    return {
        valid: Object.keys(errors).length === 0,
        errors,
    };
};

export const validateChangePasswordForm = ({
    currentPassword = '',
    newPassword = '',
    confirmPassword = '',
} = {}) => {
    const validation = validateResetPasswordForm({
        oldPassword: currentPassword,
        newPassword,
        confirmPassword,
    });

    const errors = {};
    if (validation.errors.oldPassword) {
        errors.currentPassword = validation.errors.oldPassword;
    }
    if (validation.errors.newPassword) {
        errors.newPassword = validation.errors.newPassword === 'New password must be different from current password'
            ? 'New password must be different from current'
            : validation.errors.newPassword;
    }
    if (validation.errors.confirmPassword) {
        errors.confirmPassword = validation.errors.confirmPassword;
    }

    return {
        valid: Object.keys(errors).length === 0,
        errors,
    };
};
