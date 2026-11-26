import { TextField } from '@mui/material';
export default function AddressInput({value,onChange,placeholder}: {
  value:string; onChange:(address:string)=>void; placeholder?:string;
}) {
  return <TextField fullWidth size="small" autoComplete="street-address" value={value}
    placeholder={placeholder} onChange={e=>onChange(e.target.value)}/>;
}
