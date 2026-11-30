import { Typography, Button, Box, Grid } from '@mui/material';
import { path } from '@/data/site';

export function CarouselMain() {
  return (
    <Box sx={{ position: 'relative' }}>
      <Grid container alignItems="center" spacing={3}>
          <Grid size={{ xs: 12, md: 4 }} sx={{ order: { xs: 2, md: 1 } }}>
              <Typography variant="h1" sx={{ fontSize: { xs: '1.75rem', md: '3rem' } }}>
                  Клиника «Здоровье+» в Назрани
              </Typography>
              <Typography sx={{ my: { xs: 2, md: 3 } }}>С 1999 года принимаем пациентов в Назрани. В клинике можно записаться к врачу, пройти УЗИ и сдать анализы.</Typography>
              <Button variant="contained" href={path('contacts/')}>Записаться на приём</Button>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }} sx={{ order: { xs: 1, md: 2 } }}>
              <Box component="img" alt="" src={path('images/image-2.png')}
                  className="w-full object-cover rounded-[20px]"
                  sx={{
                      aspectRatio: { xs: '3 / 2', md: 'auto' },
                      height: { xs: 'auto', md: 'max(500px, 76vh)' },
                  }}
              />
          </Grid>
      </Grid>
    </Box>
  );
}
