import { themed } from './theme';

import { Container, Box } from '@mui/material';
import { CarouselMain } from "@/shared/ui";

function Hero() {

return (
      <Box sx={{ pb: { xs: 3, md: 5 } }}>
        <Container>
          <CarouselMain />
        </Container>
      </Box>
);
}
export default themed(Hero);
