export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const isValidPassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const re = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
  return re.test(password);
};

export const isRequired = (value) => {
  if (typeof value === 'string') return value.trim().length > 0;
  return value !== null && value !== undefined;
};

export const validateForm = (data, rules) => {
  const errors = {};
  for (const field in rules) {
    const fieldRules = rules[field];
    const value = data[field];

    if (fieldRules.required && !isRequired(value)) {
      errors[field] = 'This field is required';
      continue;
    }

    if (value && fieldRules.email && !isValidEmail(value)) {
      errors[field] = 'Invalid email address';
    }

    if (value && fieldRules.minLength && value.length < fieldRules.minLength) {
      errors[field] = `Must be at least ${fieldRules.minLength} characters`;
    }
    
    if (value && fieldRules.password && !isValidPassword(value)) {
      errors[field] = 'Password must be 8+ chars with upper, lower, and number';
    }
  }
  return errors;
};
