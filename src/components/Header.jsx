import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
import React from 'react'

function Header() {
  return (
    <>
      <AppBar sx={{ backgroundColor: '#3333aace' }} position="static">
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
         
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Form
          </Typography>

          <Button sx={{ color: 'white', fontWeight: 'bold' }}>
            Login
          </Button>
        </Toolbar>
      </AppBar>
    </>
  )
}

export default Header
