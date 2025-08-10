import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { FormSchema } from '../types'
const LS_KEY = 'upliance_forms_v1'
const load = (): FormSchema[] => { try { const raw = localStorage.getItem(LS_KEY); return raw ? JSON.parse(raw) : [] } catch { return [] } }
const save = (arr: FormSchema[]) => localStorage.setItem(LS_KEY, JSON.stringify(arr))
const initialState: { forms: FormSchema[] } = { forms: load() }
const slice = createSlice({ name: 'forms', initialState, reducers: {
  saveForm(state, action: PayloadAction<FormSchema>) {
    const idx = state.forms.findIndex(f => f.id === action.payload.id)
    if (idx >= 0) state.forms[idx] = action.payload
    else state.forms.unshift(action.payload)
    save(state.forms)
  },
  deleteForm(state, action: PayloadAction<string>) {
    state.forms = state.forms.filter(f => f.id !== action.payload)
    save(state.forms)
  }
}})
export const { saveForm, deleteForm } = slice.actions
export default slice.reducer
