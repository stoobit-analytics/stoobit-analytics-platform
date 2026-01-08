import { styled } from '@mui/material/styles';
import Checkbox, { CheckboxProps } from '@mui/material/Checkbox';

const SAIcon = styled('span')({
  borderRadius: 3,
  width: 18,
  height: 18,
  boxShadow: 'inset 0 0 0 1px #C4C4C4',
  backgroundColor: 'var(--mui-palette-background-paper)',

  'input:hover ~ &': {
    backgroundColor: 'var(--mui-palette-action-hover)',
  },

  'input:disabled ~ &': {
    boxShadow: 'none',
    backgroundColor: 'var(--mui-palette-action-disabledBackground)',
  },

  'input:checked ~ &': {
    boxShadow: 'none',
    backgroundColor: 'var(--mui-palette-primary-main)',
    backgroundImage:
        "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 1.003 0 00-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0012 5z' fill='%23fff'/%3E%3C/svg%3E\")",
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
  },
});


export function SACheckbox(props: CheckboxProps) {
  return (
    <Checkbox
      sx={{ '&:hover': { bgcolor: 'transparent' } }}
      disableRipple
      color="default"
      checkedIcon={<SAIcon />}
      icon={<SAIcon />}
      {...props}
    />
  );
}