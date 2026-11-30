import { useCallback, useState } from 'react';
import { z, ZodError } from 'zod';
import { AnyType } from '@lapsi/shared/types/any-type';

/**
 * Hook for handling real-time field validation
 * Provides validation on touch, change, and blur events
 */
export function useFieldValidation<T extends z.ZodSchema>(schema: T) {
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const validateField = useCallback((fieldName: string, value: AnyType) => {
    try {
      // Extract the specific field schema
      const shape = (schema as AnyType).shape || (schema as AnyType)._def.shape();
      const fieldSchema = shape[fieldName];
      
      if (!fieldSchema) {
        console.warn(`Field schema not found for: ${fieldName}`);
        return true;
      }

      // Validate the field value
      fieldSchema.parse(value);
      
      // Clear error if validation passes
      setFieldErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
      
      return true;
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessage = error.issues[0]?.message || 'Invalid input';
        setFieldErrors(prev => ({
          ...prev,
          [fieldName]: errorMessage
        }));
        return false;
      }
      return false;
    }
  }, [schema]);

  const validateAllFields = useCallback((data: Record<string, AnyType>) => {
    try {
      schema.parse(data);
      setFieldErrors({});
      return { success: true, errors: {} };
    } catch (error) {
      if (error instanceof ZodError) {
        const errors: Record<string, string> = {};
        error.issues.forEach(issue => {
          const field = issue.path.join('.');
          errors[field] = issue.message;
        });
        setFieldErrors(errors);
        return { success: false, errors };
      }
      return { success: false, errors: {} };
    }
  }, [schema]);

  const clearFieldError = useCallback((fieldName: string) => {
    setFieldErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[fieldName];
      return newErrors;
    });
  }, []);

  const clearAllErrors = useCallback(() => {
    setFieldErrors({});
  }, []);

  return {
    fieldErrors,
    validateField,
    validateAllFields,
    clearFieldError,
    clearAllErrors,
    hasErrors: Object.keys(fieldErrors).length > 0
  };
}