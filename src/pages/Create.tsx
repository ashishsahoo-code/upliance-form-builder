import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import { Field, FormSchema, FieldType } from '../types'
import { Box, Grid, Paper, Button, TextField, Typography, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import FieldList from '../components/FieldList'
import FieldEditor from '../components/FieldEditor'
const FIELD_TYPES: FieldType[] = ['text','number','textarea','select','radio','checkbox','date']
export default function CreatePage(){
  const [schema, setSchema] = useState<FormSchema>({ id: 'draft', name: 'Untitled', createdAt: new Date().toISOString(), fields: [] })
  const [selected, setSelected] = useState<string | null>(null)
  const [saveOpen, setSaveOpen] = useState(false)
  const [saveName, setSaveName] = useState('')
  const navigate = useNavigate()
  const addField = (type: FieldType)=>{
    const f: Field = { id: uuidv4(), type, label: `${type} label`, defaultValue: '', options: type === 'select'||type==='radio' ? ['Option 1'] : undefined, validation: { required: false, minLength: null, maxLength: null, type: null }, derived: null }
    setSchema(s=> ({ ...s, fields: [...s.fields, f] }))
    setSelected(f.id)
  }
  const updateField = (id: string, patch: Partial<Field>) => setSchema(s => ({ ...s, fields: s.fields.map(f => f.id===id?{...f,...patch}:f) }))
  const removeField = (id:string) => setSchema(s=> ({ ...s, fields: s.fields.filter(f=>f.id!==id) }))
  const reorder = (from:number,to:number) => { setSchema(s=>{ const arr = [...s.fields]; const [item] = arr.splice(from,1); arr.splice(to,0,item); return {...s, fields: arr} }) }
  return (<Grid container spacing={3}><Grid item xs={12} md={4}><Paper sx={{ p:2, borderRadius: 3, boxShadow: 3, background: 'linear-gradient(180deg,#fff,#f7f3ff)' }}><Typography variant="h6" sx={{ color: '#4a148c' }}>Add Field</Typography><Box sx={{ display:'flex', gap:1, flexWrap:'wrap', mt:1 }}>{FIELD_TYPES.map(t=> <Button key={t} variant="outlined" onClick={()=>addField(t)}>{t}</Button>)}</Box><Box sx={{ mt:3 }}><FieldList fields={schema.fields} selected={selected} onSelect={setSelected} onRemove={removeField} onReorder={reorder} setSchema={setSchema} /></Box><Box sx={{ mt:2 }}><Button variant="contained" color="secondary" onClick={()=>{ setSaveOpen(true); setSaveName(schema.name||'New Form') }}>Save Form</Button><Button sx={{ ml:1 }} onClick={()=>{ setSchema({ id:'draft', name:'Untitled', createdAt:new Date().toISOString(), fields:[] }); setSelected(null) }}>Reset</Button></Box></Paper></Grid><Grid item xs={12} md={8}><Paper sx={{ p:2, borderRadius: 3, boxShadow: 3 }}><Typography variant="h6">Form Editor</Typography><TextField fullWidth label="Form Name" value={schema.name} onChange={e=>setSchema(s=>({...s, name:e.target.value}))} sx={{ my:2 }} /><Typography variant="subtitle1">Field Config</Typography>{selected ? <FieldEditor field={schema.fields.find(f=>f.id===selected)!} onChange={(patch)=>updateField(selected, patch)} allFields={schema.fields} /> : <Typography sx={{ mt:2 }}>Select a field to edit</Typography> }</Paper></Grid><Dialog open={saveOpen} onClose={()=>setSaveOpen(false)}><DialogTitle>Save Form</DialogTitle><DialogContent><TextField label="Form name" fullWidth value={saveName} onChange={e=>setSaveName(e.target.value)} /></DialogContent><DialogActions><Button onClick={()=>setSaveOpen(false)}>Cancel</Button><Button onClick={()=>{ const id = uuidv4(); const toSave: FormSchema = { ...schema, id, name: saveName || schema.name || 'Untitled', createdAt: new Date().toISOString() }; window.localStorage.setItem('upliance_forms_v1', JSON.stringify([toSave, ...JSON.parse(window.localStorage.getItem('upliance_forms_v1')||'[]')])); setSaveOpen(false); navigate(`/preview/${id}`) }}>Save</Button></DialogActions></Dialog></Grid>) }
