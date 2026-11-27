import { Typography, Button, Box, Grid } from '@mui/material';
import { path } from '@/data/site';

export function CarouselMain() {
  return (
    <Box sx={{ position: 'relative', pb: { xs: '60px', md: 0 } }}>
      <Grid container alignItems="center" spacing={3}>
          <Grid size={{ xs: 12, md: 4 }} sx={{ order: { xs: 2, md: 1 } }}>
              <Typography variant="h1" sx={{ fontSize: { xs: '1.75rem', md: '3rem' } }}>
                  26 лет на страже вашего здоровья
              </Typography>
              <Typography sx={{ my: { xs: 2, md: 3 } }}>Многопрофильная клиника «Здоровье+» в Назрани — терапия, гинекология, урология и диагностика под одной крышей.</Typography>
              <Button variant="contained" href={path('contacts/')}>Записаться на приём</Button>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }} sx={{ order: { xs: 1, md: 2 }, mb: { xs: 2, md: 0 }, pb: { xs: '50px', md: 0 } }}>
              <figure
                  className="w-full bg-no-repeat bg-cover bg-center rounded-[20px]"
                  style={{
                      backgroundImage: "url(https://placehold.co/900)",
                      height: 'clamp(500px, 76vh, 76vh)',
                      minHeight: '300px'
                  }}
              />
          </Grid>
      </Grid>
    </Box>
  );
}
