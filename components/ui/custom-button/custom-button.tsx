import * as React from 'react'
import { Button, styled } from '@mui/material'

interface CustomButtonProps {
  variant?: 'contained' | 'text' | 'outlined'
  color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning'
  size?: 'small' | 'medium' | 'large'
  onClick?: (event: any) => void
  disabled?: boolean
  // onClick?:any
  href?: string
  disableElevation?: boolean
  label: string | JSX.Element
  type?: 'button' | 'submit'
  sx?: object
  primary?: boolean
  isBorder?: boolean
}

const StyleButton = ({
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  onClick,
  disabled = false,
  href,
  disableElevation = false,
  label,
  type = 'button',
  sx,
  primary,
  isBorder
}: CustomButtonProps) => {
  const CustomButton = styled(Button)({
    width: '160px',
    height: '48px',
    backgroundColor: primary ? '#107389' : '#FFFFFF',
    borderRadius: '4px',
    '&:hover': {
      backgroundColor: primary ? '#0D6072' : 'transparent',
      border: isBorder ? '2px solid #76c8b4' : '',
      color: primary ? '#fff' : null
    }
  })

  return (
    <CustomButton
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
    </CustomButton>
  )
}

export default StyleButton
