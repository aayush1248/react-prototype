import DOMPurify from "dompurify";

// If you ever render HTML (avoid if possible), sanitize first:
export const sanitizeHTML = (dirty) => DOMPurify.sanitize(dirty, { USE_PROFILES: { html: true } });
