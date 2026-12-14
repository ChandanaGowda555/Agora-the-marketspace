export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => boolean | string;
}

export interface ValidationRules {
  [field: string]: ValidationRule;
}

/**
 * Validate object against rules
 */
export function validate(data: any, rules: ValidationRules): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  for (const [field, rule] of Object.entries(rules)) {
    const value = data[field];

    // Check required
    if (rule.required && (!value || (typeof value === "string" && value.trim() === ""))) {
      errors[field] = `${field} is required`;
      continue;
    }

    if (!value) continue;

    // Check minLength
    if (rule.minLength && typeof value === "string" && value.length < rule.minLength) {
      errors[field] = `${field} must be at least ${rule.minLength} characters`;
    }

    // Check maxLength
    if (rule.maxLength && typeof value === "string" && value.length > rule.maxLength) {
      errors[field] = `${field} must be at most ${rule.maxLength} characters`;
    }

    // Check pattern
    if (rule.pattern && typeof value === "string" && !rule.pattern.test(value)) {
      errors[field] = `${field} format is invalid`;
    }

    // Custom validation
    if (rule.custom) {
      const result = rule.custom(value);
      if (result !== true) {
        errors[field] = typeof result === "string" ? result : `${field} is invalid`;
      }
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Common validation rules
 */
export const commonRules = {
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  url: {
    pattern: /^https?:\/\/.+/,
  },
  nonEmpty: {
    required: true,
  },
};
