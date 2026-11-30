import { themed } from './theme';
import {path,clinic} from '@/data/site';
import { PageLayout } from "@/shared/ui";
import { Box, Button, Container, Typography } from "@mui/material";


const DoctorsPage = () => {
  return (
    <>

      <PageLayout title="Наши врачи">
      <Box sx={{ py: { xs: 4, md: 8 } }}>
        <Container>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' }, mb: 6 }}>
            Наши врачи
          </Typography>
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' },
            columnGap: 6,
            rowGap: { xs: 5, md: 0 },
          }}>
            {clinic.doctors.map(doctor => (
              <Box key={doctor.id} id={`doctor-${doctor.id}`} component="article" sx={{
                display: { xs: 'flex', md: 'grid' },
                flexDirection: 'column',
                gridTemplateRows: { md: 'subgrid' },
                gridRow: { md: 'span 5' },
                pb: { md: 5 },
                textAlign: 'left',
              }}>
                <Box sx={{
                  display: { xs: doctor.image ? 'block' : 'none', md: 'block' },
                  width: '100%',
                  aspectRatio: '1',
                  maxHeight: 350,
                  mb: 2,
                }}>
                  {doctor.image && (
                    <Box component="img" src={path('images/' + doctor.image)} alt={doctor.name}
                      sx={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--border-radius)' }}
                    />
                  )}
                </Box>
                  <Typography variant="h5" sx={{ mb: 0.5 }}>
                    {doctor.name}
                  </Typography>
                  <Typography sx={{ color: '#8596A7', mb: 2 }}>
                    {doctor.role}
                  </Typography>
                <Box role="region" aria-label={`О враче — ${doctor.name}`} tabIndex={0} sx={{
                  height: '5lh',
                  fontSize: 14,
                  lineHeight: 1.65,
                  overflowY: 'auto',
                  scrollbarGutter: 'stable',
                  mb: 3,
                }}>
                  <Typography sx={{ color: '#585858', fontSize: 'inherit', lineHeight: 'inherit' }}>
                    {doctor.description}
                  </Typography>
                  {doctor.services && (
                    <Box sx={{ mt: 2 }}>
                      <Typography component="h3" variant="subtitle1">Услуги врача</Typography>
                      <Box component="ul" sx={{ pl: 3, listStyleType: 'disc', fontSize: 14 }}>
                        {doctor.services.map(service => <li key={service}>{service}</li>)}
                      </Box>
                    </Box>
                  )}
                </Box>
                <Button variant="contained" href={path('contacts/')} sx={{ alignSelf: { xs: 'flex-start', md: 'end' }, justifySelf: 'start' }}>
                  Записаться на приём
                </Button>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>
    </PageLayout>
    </>
  )
}

export default themed(DoctorsPage);
