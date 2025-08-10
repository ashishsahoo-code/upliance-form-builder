import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import CreatePage from './pages/Create'
import PreviewPage from './pages/Preview'
import MyFormsPage from './pages/MyForms'
import { Container, AppBar, Toolbar, Button, Typography, Box } from '@mui/material'
export default function App(){ return (<div><AppBar position="static" color="primary" sx={{ boxShadow: 'none' }}><Toolbar><Typography variant="h6" sx={{ flex: 1, fontWeight: 600 }}>upliance.ai — Form Builder</Typography><Box sx={{ display: 'flex', gap: 1 }}><Button color="inherit" component={Link} to="/create">Create</Button><Button color="inherit" component={Link} to="/preview">Preview</Button><Button color="inherit" component={Link} to="/myforms">My Forms</Button></Box></Toolbar></AppBar><Container sx={{ mt: 4 }}><Routes><Route path="/" element={<CreatePage/>} /><Route path="/create" element={<CreatePage/>} /><Route path="/preview" element={<PreviewPage/>} /><Route path="/preview/:id" element={<PreviewPage/>} /><Route path="/myforms" element={<MyFormsPage/>} /></Routes></Container></div>) }
