import React from 'react'
import { Field } from '../types'
import { List, ListItem, ListItemText, IconButton, Box } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import ArrowUpward from '@mui/icons-material/ArrowUpward'
import ArrowDownward from '@mui/icons-material/ArrowDownward'
export default function FieldList({ fields, selected, onSelect, onRemove, onReorder }:{ fields: Field[], selected?: string | null, onSelect:(id:string|null)=>void, onRemove:(id:string)=>void, onReorder:(from:number,to:number)=>void }){
  return (<List>{fields.map((f, i) => (<ListItem key={f.id} selected={selected===f.id} secondaryAction={<Box><IconButton size="small" onClick={()=>onReorder(i, Math.max(0,i-1))}><ArrowUpward/></IconButton><IconButton size="small" onClick={()=>onReorder(i, Math.min(fields.length-1,i+1))}><ArrowDownward/></IconButton><IconButton edge="end" onClick={()=>onRemove(f.id)}><DeleteIcon/></IconButton></Box>} button onClick={()=>onSelect(f.id)} sx={{ borderRadius:2, mb:1 }}><ListItemText primary={<span style={{ fontWeight:600 }}>{f.label} <small style={{ color:'#666' }}>({f.type})</small></span>} secondary={f.derived?`Derived: ${f.derived.expression}`:''} /></ListItem>))}</List>) }
