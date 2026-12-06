/**
 * Form Types
 *
 * Type definitions for custom forms system matching backend Pydantic models
 */

/**
 * Form field input types matching backend FormFieldType enum
 */
export type FormFieldType = 'text' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'file';

/**
 * Allowed file types for field validation matching backend AllowedFileType enum
 */
export type AllowedFileType = 'application/pdf' | 'image/jpeg' | 'image/png' | 'image/webp' | 'image/heic' | 'image/heif';

/**
 * Form field validation schema structure
 */
export interface FieldValidationSchema {
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  maxSize?: number;
  allowedTypes?: AllowedFileType[];
}

/**
 * Form field definition
 */
export interface FormFieldSchema {
  id: string;
  type: FormFieldType;
  label?: string;
  placeholder?: string;
  helperText?: string;
  options?: string[];
  validation?: FieldValidationSchema;
  required: boolean;
  editable: boolean;
}

/*
 * Record of preset validation patterns
 */
export const VALIDATION_PATTERNS = {
  name: "^[A-Za-z]+(?:[' -][A-Za-z]+)*$",
  fullName: "^[A-Za-z]+(?:[' -][A-Za-z]+)*(?:\\s+[A-Za-z]+(?:[' -][A-Za-z]+)*)+$",
  email: '^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\\.[A-Za-z0-9-]+)+$',
  uoftEmail: '^[A-Za-z0-9._%+-]+@mail\\.utoronto\\.ca$',
  utorid: '^[a-z0-9]{3,8}$',
  phone: '^(\\+[1-9]\\d{0,2}[\\s.-]?)?\\d+([\\s.-]?\\d+)*$',
  url: '^(https?:\\/\\/)?[A-Za-z0-9-]+(?:\\.[A-Za-z0-9-]+)+(\\/[^\\s]*)?$',
  alphanumeric: '^[a-zA-Z0-9]+$',
}
