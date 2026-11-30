import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import { chat, clinic, path, tel } from '@/data/site';
import PageLayout from '@/shared/ui/layouts/PageLayout';
import { themed } from './theme';

const sectionHeading = { fontSize: { xs: '1.75rem', md: '2.5rem' }, mb: 3 };
const card = {
  height: '100%',
  border: '1px solid rgba(133,150,167,0.36)',
  borderRadius: 'var(--border-radius)',
  p: { xs: 2.5, md: 3 },
};

function UltrasoundPage() {
  return (
    <PageLayout title="УЗИ в Назрани">
      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <Typography sx={{ maxWidth: '70ch', mb: 3 }}>
          В клинике проводят УЗИ для взрослых и детей. Выберите исследование и согласуйте время с администратором.
          Можно уточнить возможность УЗИ на дому.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button variant="contained" href={chat('Здравствуйте! Хочу записаться на УЗИ.')}>Записаться в WhatsApp</Button>
          <Button variant="outlined" href={tel}>Позвонить</Button>
        </Stack>

        <Box component="section" sx={{ mt: { xs: 5, md: 8 } }}>
          <Typography variant="h2" sx={sectionHeading}>Исследования</Typography>
          <Grid container spacing={3} component="dl">
            {clinic.ultrasound.map(study => (
              <Grid key={study.name} size={{ xs: 12, sm: 6, md: 4 }}>
                <Box sx={{ ...card, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Typography component="dt" variant="h6">
                    {study.name === 'УЗИ сердца (ЭхоКГ)' ? (
                      <a href={path('uzi/serdtsa/')} style={{ color: 'var(--heading-color)', textDecoration: 'underline' }}>{study.name}</a>
                    ) : study.name}
                  </Typography>
                  <Typography component="dd" sx={{ mt: 'auto', color: '#585858', fontSize: 14 }}>
                    {study.price == null ? 'Стоимость по запросу' : study.price + ' ₽'}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box component="section" sx={{ mt: { xs: 5, md: 8 } }}>
          <Typography variant="h2" sx={sectionHeading}>Врачи УЗИ</Typography>
          <Grid container spacing={3}>
            {clinic.doctors.filter(doctor => doctor.performsUltrasound).map(doctor => (
              <Grid key={doctor.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Box component="article" sx={card}>
                  {doctor.image && (
                    <Box component="img" src={path('images/' + doctor.image)} alt={doctor.name} loading="lazy"
                      sx={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 'var(--border-radius)', mb: 2 }} />
                  )}
                  <Typography component="h3" variant="h5">{doctor.name}</Typography>
                  <Typography sx={{ color: '#8596A7', my: 1 }}>{doctor.role}</Typography>
                  <Typography sx={{ color: '#585858', fontSize: 14 }}>{doctor.description}</Typography>
                  {doctor.schedule && <Typography sx={{ mt: 2, fontSize: 14 }}>Часы приёма {doctor.schedule}. День визита уточните при записи.</Typography>}
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </PageLayout>
  );
}

export default themed(UltrasoundPage);
