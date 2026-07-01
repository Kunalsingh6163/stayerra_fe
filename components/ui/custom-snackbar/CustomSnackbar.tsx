import * as React from "react";
import Stack from "@mui/material/Stack";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
 
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
  props,
  ref
) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

export default function CustomSnackbar(props) {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (event?: React.SyntheticEvent | Event) => {
  

    setOpen(false);
  };
  const Exit = (event)=>{
      setOpen(false)
  }
  return (
    <Stack spacing={2} sx={{ width: "100%" }}>
      <Alert severity={props.severity}>{props.message}</Alert>    
    </Stack>
  );
}