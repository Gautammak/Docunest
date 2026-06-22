export const DOCUMENT_CATEGORIES = [
    'Onboarding',
    'Technical',
    'Security',
    'Administration',
    'Writing',
    'Support',
];

export const DOCUMENT_STATUSES = ['published', 'draft', 'archived'];

export const DOCUMENT_LIMITS = {
    titleMin: 3,
    titleMax: 120,
    contentMin: 10,
    contentMax: 20000,
    imageMaxBytes: 5 * 1024 * 1024,
    fileMaxBytes: 10 * 1024 * 1024,
};

export const validateDocumentForm = (form) => {
    const errors = {};
    const title = form.title?.trim() || '';
    const content = form.content?.trim() || '';

    if (!title) {
        errors.title = 'Title is required';
    } else if (title.length < DOCUMENT_LIMITS.titleMin) {
        errors.title = 'Title must be at least 3 characters';
    } else if (title.length > DOCUMENT_LIMITS.titleMax) {
        errors.title = 'Title cannot exceed 120 characters';
    }

    if (!form.category) {
        errors.category = 'Category is required';
    } else if (!DOCUMENT_CATEGORIES.includes(form.category)) {
        errors.category = 'Please select a valid category';
    }

    if (!content) {
        errors.content = 'Content is required';
    } else if (content.length < DOCUMENT_LIMITS.contentMin) {
        errors.content = 'Content must be at least 10 characters';
    } else if (content.length > DOCUMENT_LIMITS.contentMax) {
        errors.content = 'Content cannot exceed 20000 characters';
    }

    if (!form.status) {
        errors.status = 'Status is required';
    } else if (!DOCUMENT_STATUSES.includes(form.status)) {
        errors.status = 'Please select a valid status';
    }

    if (form.imageFile && form.imageFile.size > DOCUMENT_LIMITS.imageMaxBytes) {
        errors.imageUrl = 'Image must be under 5MB';
    }

    if (form.file && form.file.size > DOCUMENT_LIMITS.fileMaxBytes) {
        errors.fileUrl = 'File must be under 10MB';
    }

    return {
        valid: Object.keys(errors).length === 0,
        errors,
    };
};
