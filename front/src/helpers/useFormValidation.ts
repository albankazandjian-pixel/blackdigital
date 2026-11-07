import i18n from '@/plugins/i18n'
import FormError from './FormError'
import ServerError from './ServerError'

export type Fields = { [key: string]: { value: string | boolean; optional?: boolean } }

export type ErrorMessages = { [key: string]: string }

export const validateForm = (fields: Fields) => {
  const errors: ErrorMessages = {}
  Object.keys(fields).forEach((field) => {
    if (!fields[field].optional && !fields[field].value) {
      errors[field] = i18n.global.t(`form@error-required_${field}`) + '.'
    }
  })
  if (Object.keys(errors).length) {
    throw new FormError('Form error', errors)
  }
}

export const getFormValues = (fields: Fields): Record<string, string | number | boolean> => {
  const res: Record<string, string | number | boolean> = {}
  Object.keys(fields).forEach((field) => {
    res[field] = fields[field].value
  })
  return res
}

export const handleError = (error: unknown): { field: ErrorMessages; form: string } => {
  if (error instanceof FormError) {
    // scroll to first error
    const element = document.getElementById(Object.keys(error.errors)[0])
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 40
      window.scrollTo({ top: y, behavior: 'smooth' })
      element.focus({ preventScroll: true })
    }
    return { field: error.errors, form: '' }
  } else if (error instanceof ServerError) {
    return { field: {}, form: error.message }
  }
  return { field: {}, form: '' }
}
