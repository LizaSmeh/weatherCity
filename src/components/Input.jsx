import { TextField } from "@mui/material";

export const Input = ({ city, setCity }) => {
  return (
    <TextField
      value={city}
      label="Введите город"
      onChange={(event) => setCity(event.target.value)}
      sx={{ width: "500px", input: { color: "white" }, label: { color: "white" } }}
      variant="outlined"
    />
  );
};
