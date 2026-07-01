import * as React from 'react'
import CustomButton from './custom-button'
import { ComponentStory } from '@storybook/react'

export default {
  title: 'Buttons',
  component: CustomButton,
  argTypes: {
    onClick: { action: 'clicked' }
  }
}

const Template: ComponentStory<typeof CustomButton> = (args) => {
  return (
    <>
      <CustomButton {...args} />
    </>
  )
}
export const Contained_Button_secondary_small_Link = Template.bind({})
Contained_Button_secondary_small_Link.args = {
  variant: 'contained',
  color: 'secondary',
  size: 'small',
  href: '#contained-buttons',
  disableElevation: 'true',
  label: 'Button'
}

export const Contained_Button_success_medium_disable_link = Template.bind({})
Contained_Button_success_medium_disable_link.args = {
  variant: 'contained',
  color: 'success',
  size: 'medium',
  disabled: true,
  href: '#contained-buttons',
  label: 'Button'
}

export const Contained_Button_error_large_disableElevation_link = Template.bind({})
Contained_Button_error_large_disableElevation_link.args = {
  variant: 'outlined',
  color: 'error',
  size: 'large',
  href: '#contained-buttons',
  disableElevation: true,
  label: 'Button'
}

export const Text_Button_secondary_small_disable_link = Template.bind({})
Text_Button_secondary_small_disable_link.args = {
  variant: 'text',
  color: 'secondary',
  size: 'small',
  disabled: true,
  href: '#text-buttons',
  label: 'Button'
}

export const Text_Button_success_medium_disableElevation_Link = Template.bind({})
Text_Button_success_medium_disableElevation_Link.args = {
  variant: 'text',
  color: 'success',
  size: 'medium',
  href: '#text-buttons',
  disableElevation: true,
  label: 'Button'
}

export const Text_Button_error_large_link = Template.bind({})
Text_Button_error_large_link.args = {
  variant: 'text',
  color: 'error',
  size: 'large',
  href: '#text-buttons',
  label: 'Button'
}

export const Outlined_Button_secondary_small_disableElevation_link = Template.bind({})
Outlined_Button_secondary_small_disableElevation_link.args = {
  variant: 'outlined',
  color: 'secondary',
  size: 'small',
  href: '#outlined-buttons',
  disableElevation: true,
  label: 'Button'
}

export const Outlined_Button_success_medium_link = Template.bind({})
Outlined_Button_success_medium_link.args = {
  variant: 'outlined',
  color: 'success',
  size: 'medium',
  href: '#outlined-buttons',
  label: 'Button'
}

export const Outlined_Button_error_large_disable_link = Template.bind({})
Outlined_Button_error_large_disable_link.args = {
  variant: 'outlined',
  color: 'error',
  size: 'large',
  disabled: true,
  href: '#outlined-buttons',
  label: 'Button'
}
