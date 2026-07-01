import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';
import { Dropdown } from './Dropdown'


export default {
    title: 'Example/Dropdown',
    component: Dropdown
} as ComponentMeta<typeof Dropdown>;

const optionArray = ["value-1", "value-2", 'value-3', 'value-4'];

const Template: ComponentStory<typeof Dropdown> = (args) => <Dropdown {...args} />;



export const Disable = Template.bind({});
Disable.args = {
    variant: "standard",
    helperText: 'Disabled',
    options: optionArray,
    disabled: true

};
export const Standard = Template.bind({});
Standard.args = {
    variant: "standard",
    helperText: 'Standard Input field',
    options: optionArray,
    sx: {
        m: 1,
        minWidth: 120

    }


};
export const Filled = Template.bind({});
Filled.args = {
    variant: "filled",
    helperText: 'Filled Input field',
    options: optionArray,
    // multiple:true


};
export const Error = Template.bind({});
Error.args = {
    variant: "standard",
    helperText: 'Error........',
    options: optionArray,
    error: true,
    sx: {
        m: 1,
        minWidth: 200

    },
    color: "error"

};
export const helperText = Template.bind({});
helperText.args = {
    variant: "standard",
    helperText: 'Please fill the required input',
    options: optionArray,
    color: "primary"

};

export const multipleSelect = Template.bind({});
multipleSelect.args = {
    variant: "standard",
    helperText: 'here You can select multiple input',
    options: optionArray,
    color: "secondary",
    multiple: true,

};
export const PlaceHolder = Template.bind({});
PlaceHolder.args = {
    variant: "standard",
    options: optionArray,
    color: "secondary",
    multiple: true,
    placeholder: "Select Options"

};
export const Checkmark = Template.bind({});
Checkmark.args = {
    variant: "standard",
    options: optionArray,
    color: "secondary",
    multiple: true,
    placeholder: "Select Options",
    isCheckbox: true

};
export const Chips = Template.bind({});
Chips.args = {
    variant: "filled",
    options: optionArray,
    color: "success",
    multiple: true,
    placeholder: "Select Options",
    isCheckbox: true,
    isChip: true

};