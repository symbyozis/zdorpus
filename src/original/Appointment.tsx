import { sendRequest } from '@/shared/lib/clinicApi';
import { themed } from './theme';
import { path } from '@/data/site';
import { useState } from 'react';
import PhoneMaskInput from '@/shared/ui/components/PhoneMaskInput';
import { SPECIALISTS } from '@/shared/config/specialists';

import { Button, Box, Card, TextField, MenuItem, Grid, Alert, CircularProgress } from '@mui/material';
import { SectionLayout } from "@/shared/ui";

function Appointment() {
  const [name, setName] = useState('')
  const [doctor, setDoctor] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorText, setErrorText] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim() || !doctor || !appointmentDate || !birthDate || !phone.trim()) {
      setStatus('error')
      setErrorText('Пожалуйста, заполните все обязательные поля')
      return
    }

    setStatus('loading')

    try {
      await sendRequest([`Запись на приём: ${doctor}`, `Имя: ${name}`, `Телефон: ${phone}`, `Дата приёма: ${appointmentDate}`, `Дата рождения: ${birthDate}`, email].filter(Boolean).join("\n"));
      setName('');
      setDoctor('');
      setAppointmentDate('');
      setBirthDate('');
      setPhone('');
      setEmail('');
      setStatus('success');
    } catch {
      setErrorText('Не удалось отправить заявку. Попробуйте ещё раз или позвоните в клинику.');
      setStatus('error');
    }
  }

return (
      <SectionLayout title="Записаться на прием">
        <Card
          component="form"
          onSubmit={handleSubmit}
          sx={{
            py: { xs: 3, md: 10 },
            px: { xs: 2, md: 0 },
            border: '1px solid rgba(133, 150, 167, 0.36)',
            boxShadow: 'none',
            borderRadius: { xs: '10px', md: '20px' }
          }}
        >
          <Grid container alignItems="center">
            <Grid size={{ xs: 12, md: 4 }} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box
                component="img"
                src={path('images/image-3.png')}
                sx={{
                  width: '100%',
                  maxHeight: '440px',
                  borderRadius: '0 var(--border-radius) var(--border-radius) 0',
                  objectFit: 'cover'
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 8 }} sx={{ px: { xs: 2, md: 5 } }}>
              <Grid container spacing={{ xs: 2, md: 3 }}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <div>
                    <Box component="label" sx={{ fontSize: '14px', fontWeight: '500', lineHeight: '30px', color: '#585858' }}>
                      ФИО <Box component="span" sx={{ color: 'red' }}>*</Box>
                    </Box>
                    <TextField size="small" fullWidth value={name} onChange={e => setName(e.target.value)} sx={{ mb: 2, background: 'rgba(var(--input-bg), .15)' }} />
                  </div>
                  <div>
                    <Box component="label" sx={{ fontSize: '14px', fontWeight: '500', lineHeight: '30px', color: '#585858' }}>
                      Доктор <Box component="span" sx={{ color: 'red' }}>*</Box>
                    </Box>
                    <TextField select size="small" fullWidth value={doctor} onChange={e => setDoctor(e.target.value)} sx={{ mb: 2, background: 'rgba(var(--input-bg), .15)' }}>
                      {SPECIALISTS.map((s) => (
                        <MenuItem key={s} value={s}>{s}</MenuItem>
                      ))}
                    </TextField>
                  </div>
                  <div>
                    <Box component="label" sx={{ fontSize: '14px', fontWeight: '500', lineHeight: '30px', color: '#585858' }}>
                      Дата приема <Box component="span" sx={{ color: 'red' }}>*</Box>
                    </Box>
                    <TextField type="date" size="small" fullWidth value={appointmentDate} onChange={e => setAppointmentDate(e.target.value)} sx={{ mb: 2, background: 'rgba(var(--input-bg), .15)' }} />
                  </div>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <div>
                    <Box component="label" sx={{ fontSize: '14px', fontWeight: '500', lineHeight: '30px', color: '#585858' }}>
                      Дата рождения <Box component="span" sx={{ color: 'red' }}>*</Box>
                    </Box>
                    <TextField type="date" size="small" fullWidth value={birthDate} onChange={e => setBirthDate(e.target.value)} sx={{ mb: 2, background: 'rgba(var(--input-bg), .15)' }} />
                  </div>
                  <div>
                    <Box component="label" sx={{ fontSize: '14px', fontWeight: '500', lineHeight: '30px', color: '#585858' }}>
                      Телефон <Box component="span" sx={{ color: 'red' }}>*</Box>
                    </Box>
                    <TextField size="small" fullWidth value={phone} onChange={e => setPhone(e.target.value)} sx={{ mb: 2, background: 'rgba(var(--input-bg), .15)' }} placeholder="+7 (___) ___-__-__" slotProps={{ input: { inputComponent: PhoneMaskInput as any } }} />
                  </div>
                  <div>
                    <Box component="label" sx={{ fontSize: '14px', fontWeight: '500', lineHeight: '30px', color: '#585858' }}>
                      Email
                    </Box>
                    <TextField size="small" fullWidth value={email} onChange={e => setEmail(e.target.value)} sx={{ mb: 2, background: 'rgba(var(--input-bg), .15)' }} />
                  </div>
                </Grid>
                {status === 'success' && (
                  <Grid size={12}>
                    <Alert severity="success">Запись создана! Мы свяжемся с вами для подтверждения.</Alert>
                  </Grid>
                )}
                {status === 'error' && (
                  <Grid size={12}>
                    <Alert severity="error">{errorText}</Alert>
                  </Grid>
                )}
                <Button
                  type="submit"
                  variant="contained"
                  disabled={status === 'loading'}
                  startIcon={status === 'loading' ? <CircularProgress size={18} color="inherit" /> : null}
                  sx={{ width: { xs: '100%', md: 'auto' } }}
                >
                  {status === 'loading' ? 'Отправка...' : 'Отправить'}
                </Button>
              </Grid>
            </Grid>
          </Grid>
        </Card>
      </SectionLayout>
);
}
export default themed(Appointment);
