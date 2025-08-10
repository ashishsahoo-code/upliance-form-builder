import { FormSchema } from '../types'
const LS_KEY = 'upliance_forms_v1'
export const loadForms = (): FormSchema[] => { try { const r = localStorage.getItem(LS_KEY); return r ? JSON.parse(r) : [] } catch { return [] } }
export const saveForms = (forms: FormSchema[]) => localStorage.setItem(LS_KEY, JSON.stringify(forms))
