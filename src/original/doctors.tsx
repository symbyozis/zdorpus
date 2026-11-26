import { themed } from './theme';
import {path,chat,clinic} from '@/data/site';
import { PageLayout } from "@/shared/ui";
import { Box, Button, Container, Grid, Typography } from "@mui/material";


const DoctorsPage = () => {
  return (
    <>

      <PageLayout title="Наши врачи">
      <Box sx={{ py: { xs: 4, md: 8 } }}>
        <Container>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' }, mb: 6 }}>
            Наши врачи
          </Typography>
          <Grid container spacing={6}>
            {clinic.doctors.map(doctor => (
              <Grid size={{ xs: 12, md: 4 }} key={doctor.name}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box
                    component="img"
                    src={doctor.image ? path('images/'+doctor.image) : 'https://placehold.co/500'}
                    alt={doctor.name}
                    sx={{
                      width: '100%',
                      maxHeight: 350,
                      objectFit: 'cover',
                      objectPosition: 'center',
                      borderRadius: 'var(--border-radius)',
                      mb: 2,
                    }}
                  />
                  <Typography variant="h5" sx={{ mb: 0.5 }}>
                    {doctor.name}
                  </Typography>
                  <Typography sx={{ color: '#8596A7', mb: 2 }}>
                    {doctor.role}
                  </Typography>
                  <Typography sx={{ color: '#585858', fontSize: 14, mb: 3, minHeight: 90 }}>
                    {doctor.description}
                  </Typography>
                  <Button variant="contained" href={path('contacts/')}>
                    Записаться на приём
                  </Button>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </PageLayout>
    </>
  )
}

export default themed(DoctorsPage);
