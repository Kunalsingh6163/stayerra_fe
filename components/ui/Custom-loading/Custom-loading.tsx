import React from 'react'
import CustomTextField from '@component-library/components/mui-overrides/CustomTextField/CustomTextField'
import StyleButton from '@component-library/components/mui-overrides/CustomButton/CustomButton'
import Box from '@mui/material/Box'
import { Skeleton } from '@mui/material'

export default function LoadingComponent() {
  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <Skeleton animation="pulse" height={'60vh'} width="60%" style={{ margin: 'auto', padding: 'auto', backgroundColor: '#AEAEAE' }} />
        <Box sx={{ margin: 'auto', padding: 'auto' }}>
          <CustomTextField label="" placeholder={'Message YourPath'} sx={{ width: '65ch' }} />
          <StyleButton sx={{ width: '85px', height: '40px', backgroundColor: '#AEAEAE' }} label="Send" primary={true} />
        </Box>
      </Box>
    </>
  )
}
