import * as React from 'react'
import { Button, styled } from '@mui/material'

interface CustomBackButtonProps {
  variant?: 'contained' | 'text' | 'outlined'
  color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning'
  size?: 'small' | 'medium' | 'large'
  onClick?: () => void
  disabled?: boolean
  href?: string
  disableElevation?: boolean
  label: any
  type?: 'button' | 'submit'
  sx?: object
}

const StyleButton = ({
  variant = 'outlined',
  color = 'primary',
  size = 'medium',
  onClick,
  disabled = false,
  href,
  disableElevation = false,
  label,
  type = 'button',
  sx
}: CustomBackButtonProps) => {
  return (
    <CustomBackButton
      variant={variant}
      color={color}
      size={size}
      onClick={onClick}
      disabled={disabled}
      disableElevation={disableElevation}
      type={type}
      href={href}
      sx={sx}
    >
      {label}
    </CustomBackButton>
  )
}

const CustomBackButton = styled(Button)({
  width: '160px',
  height: '48px',
  backgroundColor: '#FFFFFF',
  borderRadius: '4px'
})

export default StyleButton
