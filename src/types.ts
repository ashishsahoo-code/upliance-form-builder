export type FieldType = 'text'|'number'|'textarea'|'select'|'radio'|'checkbox'|'date'
export interface ValidationRule { required?: boolean; minLength?: number | null; maxLength?: number | null; pattern?: string | null; type?: 'email'|'password'|null }
export interface Field { id: string; type: FieldType; label: string; defaultValue?: any; options?: string[]; validation?: ValidationRule; derived?: { parents: string[]; expression: string } | null }
export interface FormSchema { id: string; name: string; createdAt: string; fields: Field[] }
