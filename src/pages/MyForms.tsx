import React from 'react'
import { loadForms } from '../utils/localStorage'
import { List, ListItem, ListItemText, Button, Paper, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
export default function MyForms(){ const forms = loadForms(); const nav = useNavigate(); return (<Paper sx={{ p:3, borderRadius:3, boxShadow:3 }}><Typography variant="h6">Saved Forms</Typography><List>{forms.map(f=> (<ListItem key={f.id} secondaryAction={<Button onClick={()=>nav(`/preview/${f.id}`)}>Open</Button>} sx={{ borderRadius:2, mb:1 }}><ListItemText primary={f.name} secondary={new Date(f.createdAt).toLocaleString()} /></ListItem>))}</List></Paper>) }
