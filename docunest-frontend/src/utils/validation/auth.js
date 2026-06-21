import { validators } from './validators';
/**
 * Validate login form
 */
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
