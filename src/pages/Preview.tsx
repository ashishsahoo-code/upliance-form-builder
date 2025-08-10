import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { loadForms } from '../utils/localStorage'
import { FormSchema } from '../types'
import { Paper, Typography, TextField, Button, MenuItem, FormControlLabel, Checkbox, Box } from '@mui/material'
function evalDerived(expr: string, context: Record<string, any>){ try{ const fn = new Function(...Object.keys(context), `return ${expr}`); return fn(...Object.values(context)) }catch{ return '' } }
function validateValue(value: any, field: any): string | null {
  const v = value ?? ''
  if (field.validation?.required && (v === '' || v === null || v === undefined)) return 'Required'
  if (field.validation?.minLength && ((''+v).length) < field.validation.minLength) return `Min length ${field.validation.minLength}`
  if (field.validation?.maxLength && ((''+v).length) > field.validation.maxLength) return `Max length ${field.validation.maxLength}`
  if (field.validation?.type === 'email') { const re = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/; if (!re.test(v)) return 'Invalid email format' }
  if (field.validation?.type === 'password') { if (!/^.*(?=.{8,})(?=.*\d).*$/ .test(v)) return 'Password must be at least 8 chars & contain a number' }
  return null
}
export default function PreviewPage(){
  const { id } = useParams()
  const [schema, setSchema] = useState<FormSchema | null>(null)
  const [values, setValues] = useState<Record<string, any>>({})
  const [errors, setErrors] = useState<Record<string,string>>({})
  useEffect(()=>{ const forms = loadForms(); if (id) {
    setSchema(forms.find(f => f.id === id) || null);
  } else {
    setSchema({
      id: 'preview',
      name: 'Live Preview',
      createdAt: new Date().toISOString(),
      fields: []
    });
  } },[id])
  useEffect(()=>{ if (!schema) return; const init: Record<string, any> = {}; schema.fields.forEach(f=> init[f.id] = f.defaultValue ?? ''); setValues(init) },[schema])
  useEffect(()=>{ if (!schema) return; const ctx = { ...values }; const next = {...values}; schema.fields.forEach(f=>{ if (f.derived){ next[f.id] = evalDerived(f.derived.expression, ctx) } }); setValues(next) },[values?.__trigger, schema])
  if (!schema) return <Typography>No form found</Typography>
  const handleChange = (id:string, v:any)=>{ setValues(prev=>({ ...prev, [id]: v, __trigger: Math.random() })) }
  const validateForm = ()=>{ const errs: Record<string,string> = {}; schema.fields.forEach(f=>{ const err = validateValue(values[f.id], f); if (err) errs[f.id] = err }); setErrors(errs); return Object.keys(errs).length===0 }
  return (<Paper sx={{ p:3, borderRadius: 3, backgroundColor: '#f9f9ff' }}><Typography variant="h5" sx={{ color: '#673ab7', fontWeight: 'bold' }}>{schema.name}</Typography><form onSubmit={e=>{ e.preventDefault(); if (validateForm()) alert('Form valid (submission simulated)') }}><Box sx={{ display:'grid', gap:2, mt:2 }}>{schema.fields.map(f => {
  if (f.type === 'text' || f.type === 'number' || f.type === 'date') {
    return (
      <TextField
        key={f.id}
        fullWidth
        label={f.label}
        value={values[f.id] || ''}
        onChange={e => handleChange(f.id, e.target.value)}
        helperText={errors[f.id]}
        error={!!errors[f.id]}
      />
    );
  } else if (f.type === 'textarea') {
    return (
      <TextField
        key={f.id}
        fullWidth
        label={f.label}
        multiline
        rows={4}
        value={values[f.id] || ''}
        onChange={e => handleChange(f.id, e.target.value)}
        helperText={errors[f.id]}
        error={!!errors[f.id]}
      />
    );
  } else if (f.type === 'select') {
    return (
      <TextField
        key={f.id}
        select
        fullWidth
        label={f.label}
        value={values[f.id] || ''}
        onChange={e => handleChange(f.id, e.target.value)}
        helperText={errors[f.id]}
        error={!!errors[f.id]}
      >
        {(f.options || []).map(o => (
          <MenuItem key={o} value={o}>
            {o}
          </MenuItem>
        ))}
      </TextField>
    );
  } else if (f.type === 'checkbox') {
    return (
      <FormControlLabel
        key={f.id}
        control={
          <Checkbox
            checked={!!values[f.id]}
            onChange={e => handleChange(f.id, e.target.checked)}
          />
        }
        label={f.label}
      />
    );
  }
  return null;
})}</Box><Button type="submit" variant="contained" sx={{ mt:3, backgroundColor: '#009688', '&:hover':{ backgroundColor: '#00796b' } }}>Submit</Button></form></Paper>) }
