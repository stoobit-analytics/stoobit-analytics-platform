import { TextField, OutlinedInput, TextFieldProps } from "@mui/material";

const SATextField = (props: TextFieldProps) => {
  return (
    <TextField
      {...props}
      variant="outlined"
      slots={{
        input: OutlinedInput,
        ...props.slots, 
      }}
      slotProps={{
        input: {
          sx: { borderRadius: 2.4 },
          ...props.slotProps?.input, 
        },
        ...props.slotProps, 
      }}
    />
  );
};

export default SATextField