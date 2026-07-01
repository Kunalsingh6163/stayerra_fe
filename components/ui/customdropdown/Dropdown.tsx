import React, { useState } from 'react';
import { Box, Checkbox, Chip, FormControl, FormHelperText, InputLabel, ListItemText, MenuItem, OutlinedInput, Select, SelectChangeEvent } from '@mui/material';
interface DropdownProps {
    color?: "inherit" | "primary" | "secondary" | "success" | "error" | "info" | "warning";
    variant?: "filled" | "standard" | "outlined";
    size?: 'small' | 'medium' | undefined;
    options: any;
    selected?: string;
    required?: boolean;
    placeholder?: string;
    label: string;
    sx?: object;
    helperText?: string;
    onChange?: any;
    multiple?: boolean;
    isCheckbox?: boolean;
    isChip?: boolean;
    error?: boolean;
    disabled?: boolean;

}


const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
    PaperProps: {
        style: {
            maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
            width: 250,
        },
    },
};


export const Dropdown = ({
    size = 'medium',
    color = 'primary',
    variant = 'standard',
    onChange,
    label = 'Select',
    selected,
    placeholder = 'placeholder',
    required,
    sx = {
        m: 1,
        minWidth: 150
    },
    multiple,
    isCheckbox,
    isChip,
    options,
    helperText,
    disabled,
    error,

    ...props
}: DropdownProps) => {
    const [data, setdata] = React.useState<string[]>([]);
    const handleChange = (event: SelectChangeEvent<typeof data>) => {
        const {
            target: { value },
        } = event;
        setdata(typeof value === 'string' ? value.split(',') : value);
        onChange(typeof value === 'string' ? value.split(',') : value);
    }
    return (<FormControl variant={variant} error={error} >
        <InputLabel required={required}>{label}</InputLabel>
        <Select
            label={label}
            disabled={disabled}
            error={error}
            multiple={multiple}
            value={data}
            MenuProps={MenuProps}
            sx={sx}
            size={size}
            margin={'dense'}
            placeholder={placeholder}
            {...props}

            onChange={handleChange}

            renderValue={(selected) => isChip ? <><Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {selected.map((value) => (

                    <Chip key={value} label={value} />
                ))}
            </Box></> : selected.join(', ')}
        >




            {placeholder !== undefined ? <MenuItem disabled value="">
                <em>{placeholder}</em>
            </MenuItem> : ''}
            {options.map((option: string) => (


                <MenuItem key={option} value={option}>
                    {isCheckbox ? <><Checkbox checked={data.indexOf(option) > -1} />
                        <ListItemText primary={option} /></> : <ListItemText primary={option} />}
                </MenuItem>
            ))}
        </Select>
        <FormHelperText>{helperText}</FormHelperText>
    </FormControl>
    );
};