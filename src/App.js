import { Container, Paper, Typography } from "@mui/material";
import Stopwatch from "./components/Stopwatch";

function App() {
  return (
    <Container maxWidth="sm" sx={{ textAlign: "center", mt: 5 }}>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="h4" gutterBottom>
           Stopwatch
        </Typography>
        <Stopwatch />
      </Paper>
    </Container>
  );
}

export default App;
