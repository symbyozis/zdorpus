import { sendRequest } from '@/shared/lib/clinicApi';
import { themed } from './theme';
import {path,clinic} from '@/data/site';
import React, { useState } from "react";
import PhoneMaskInput from '@/shared/ui/components/PhoneMaskInput';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  TextField,
  Button,
  Alert,
  CircularProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  MenuItem,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { PageLayout } from "@/shared/ui";
import { phoneFormat } from "@/shared/lib";
import appConfig from "@/shared/config/app.config.json";
import { SPECIALISTS } from "@/shared/config/specialists";
import AddressInput from "@/shared/ui/components/AddressInput";

const { contacts } = appConfig;
const phone = phoneFormat(contacts.phone);

const benefits = [
  {
    title: "Без поездки в клинику",
    text: "Врач сам приедет к вам домой — не нужно стоять в очереди и сидеть в общем коридоре с другими пациентами.",
  },
  {
    title: "Опытный терапевт",
    text: "Принимаем с 1999 года. На дом выезжает врач, который проведёт полноценный осмотр и назначит лечение.",
  },
  {
    title: "УЗИ на дому",
    text: "Возможность проведения нужного исследования можно уточнить при записи.",
  },
  {
    title: "Удобное время",
    text: "Согласуем визит на удобный для вас день и час в рамках режима работы клиники.",
  },
];

const bookingDetails = [
  "Населённый пункт, улица и номер дома",
  "Нужен осмотр врача или УЗИ",
  "Предпочтительный день и время визита",
  "Телефон для подтверждения записи",
];

const steps = [
  {
    title: "Оставляете заявку",
    text: "Звоните по телефону или заполняете форму на этой странице — указываете адрес и что беспокоит.",
  },
  {
    title: "Согласуем визит",
    text: "Перезваниваем, уточняем детали и подбираем удобное время приезда врача.",
  },
  {
    title: "Врач приезжает на дом",
    text: "Проводит осмотр, ставит диагноз, назначает лечение и отвечает на вопросы.",
  },
  {
    title: "Получаете назначения",
    text: "Вы остаётесь дома с понятным планом лечения и рекомендациями врача.",
  },
];

const faq = [
  {
    q: "Сколько стоит вызов врача на дом?",
    a: "Стоимость вызова врача на дом уточняйте по телефону +7 928 799-73-99 — она зависит от объёма осмотра и необходимых процедур.",
  },
  {
    q: "В каких районах вы выезжаете на дом?",
    a: "Назовите администратору ваш населённый пункт и улицу. Он уточнит возможность выезда.",
  },
  {
    q: "Какой врач приезжает на дом?",
    a: "При записи администратор уточнит, какой специалист сможет приехать по вашему адресу.",
  },
  {
    q: "Можно ли сдать анализы при вызове врача на дом?",
    a: "Уточните возможность забора материала для нужного исследования при записи.",
  },
];

const CallDoctorPage = () => {
  const [name, setName] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [address, setAddress] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phoneInput.trim() || !address.trim()) {
      setStatus("error");
      setErrorText("Пожалуйста, укажите имя, телефон и адрес");
      return;
    }

    setStatus("loading");

    const message = [
      "🏠 Вызов врача на дом",
      `Адрес: ${address}`,
      specialist ? `Направление: ${specialist}` : null,
      preferredTime ? `Удобное время: ${preferredTime}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await sendRequest([name,phoneInput,message].join("\n"));
      setName('');
      setPhoneInput('');
      setAddress('');
      setSpecialist('');
      setPreferredTime('');
      setStatus('success');
    } catch {
      setErrorText('Не удалось отправить заявку. Попробуйте ещё раз или позвоните в клинику.');
      setStatus('error');
    }
  };

  return (
    <>


      <PageLayout title="Вызов врача на дом">
        <Box sx={{ py: { xs: 4, md: 8 } }}>
          <Container>
            {/* Вступление */}
            <Grid container spacing={4} alignItems="center">
              <Grid size={{ xs: 12, md: 7 }}>
                <Typography
                  variant="h2"
                  sx={{ fontSize: { xs: "1.5rem", md: "2.25rem" }, mb: 2 }}
                >
                  Вызов врача на дом в Назрани
                </Typography>
                <Typography sx={{ mb: 2, color: "#585858" }}>
                  В клинике «Здоровье+» можно согласовать осмотр врача или УЗИ на дому.
                  Сообщите администратору свой адрес и уточните время и стоимость выезда.
                </Typography>
                <Typography sx={{ mb: 3, color: "#585858" }}>
                  Вызвать врача на дом особенно удобно для пожилых, маломобильных пациентов,
                  при высокой температуре и состояниях, когда дорога в клинику тяжела.
                </Typography>
                <Button
                  variant="contained"
                  size="large"
                  href={`tel:${contacts.phone}`}
                >
                  Вызвать врача — {phone}
                </Button>
              </Grid>
              <Grid size={{ xs: 12, md: 5 }}>
                <Box
                  component="img"
                  src={path('images/image.png')}
                  alt="Вызов врача на дом в Назрани — клиника «Здоровье+»"
                  sx={{ width: "100%", borderRadius: "var(--border-radius)" }}
                />
              </Grid>
            </Grid>

            {/* Преимущества */}
            <Box sx={{ mt: { xs: 6, md: 10 } }}>
              <Typography variant="h2" sx={{ fontSize: { xs: "1.5rem", md: "2rem" }, mb: 4 }}>
                Почему пациенты выбирают вызов врача из «Здоровье+»
              </Typography>
              <Grid container spacing={3}>
                {benefits.map((item) => (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.title}>
                    <Box
                      sx={{
                        p: 3,
                        height: "100%",
                        border: "1px solid rgba(133,150,167,0.36)",
                        borderRadius: "var(--border-radius)",
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, fontSize: 18 }}>
                        {item.title}
                      </Typography>
                      <Typography sx={{ color: "#585858", fontSize: 14 }}>
                        {item.text}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* Показания */}
            <Box sx={{ mt: { xs: 6, md: 10 } }}>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography
                    variant="h2"
                    sx={{ fontSize: { xs: "1.5rem", md: "2rem" }, mb: 3 }}
                  >
                    Что сообщить при записи
                  </Typography>
                  <List disablePadding>
                    {bookingDetails.map((item) => (
                      <ListItem key={item} disableGutters alignItems="flex-start">
                        <ListItemIcon sx={{ minWidth: 36, mt: "4px" }}>
                          <CheckCircleOutlineIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary={item}
                          primaryTypographyProps={{ color: "#585858" }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography
                    variant="h2"
                    sx={{ fontSize: { xs: "1.5rem", md: "2rem" }, mb: 3 }}
                  >
                    Как проходит вызов врача
                  </Typography>
                  <Grid container spacing={2}>
                    {steps.map((step, index) => (
                      <Grid size={12} key={step.title}>
                        <Box sx={{ display: "flex", gap: 2 }}>
                          <Box
                            sx={{
                              flexShrink: 0,
                              width: 36,
                              height: 36,
                              borderRadius: "50%",
                              background: "var(--primary-color)",
                              color: "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontWeight: 700,
                            }}
                          >
                            {index + 1}
                          </Box>
                          <Box>
                            <Typography sx={{ fontWeight: 600 }}>{step.title}</Typography>
                            <Typography sx={{ color: "#585858", fontSize: 14 }}>
                              {step.text}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </Grid>
            </Box>

            {/* Форма заявки */}
            <Box sx={{ mt: { xs: 6, md: 10 } }}>
              <Typography variant="h2" sx={{ fontSize: { xs: "1.5rem", md: "2rem" }, mb: 1 }}>
                Оставить заявку на вызов врача
              </Typography>
              <Typography sx={{ mb: 3, color: "#585858" }}>
                Заполните форму — мы перезвоним, чтобы согласовать удобное время. Или
                позвоните напрямую: <a href={`tel:${contacts.phone}`}>{phone}</a>
              </Typography>
              <Card
                component="form"
                onSubmit={handleSubmit}
                sx={{
                  p: { xs: 2, md: 4 },
                  border: "1px solid rgba(133, 150, 167, 0.36)",
                  boxShadow: "none",
                  borderRadius: { xs: "10px", md: "20px" },
                }}
              >
                <Grid container spacing={{ xs: 2, md: 3 }}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box component="label" sx={{ fontSize: "14px", fontWeight: "500", lineHeight: "30px", color: "#585858" }}>
                      ФИО <Box component="span" sx={{ color: "red" }}>*</Box>
                    </Box>
                    <TextField size="small" fullWidth value={name} onChange={(e) => setName(e.target.value)} sx={{ background: "rgba(var(--input-bg), .15)" }} />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box component="label" sx={{ fontSize: "14px", fontWeight: "500", lineHeight: "30px", color: "#585858" }}>
                      Телефон <Box component="span" sx={{ color: "red" }}>*</Box>
                    </Box>
                    <TextField size="small" fullWidth value={phoneInput} onChange={(e) => setPhoneInput(e.target.value)} sx={{ background: "rgba(var(--input-bg), .15)" }} placeholder="+7 (___) ___-__-__" slotProps={{ input: { inputComponent: PhoneMaskInput as any } }} />
                  </Grid>
                  <Grid size={12}>
                    <Box component="label" sx={{ fontSize: "14px", fontWeight: "500", lineHeight: "30px", color: "#585858" }}>
                      Адрес <Box component="span" sx={{ color: "red" }}>*</Box>
                    </Box>
                    <AddressInput value={address} onChange={setAddress} placeholder="Начните вводить адрес..." />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box component="label" sx={{ fontSize: "14px", fontWeight: "500", lineHeight: "30px", color: "#585858" }}>
                      Направление / Врач
                    </Box>
                    <TextField select size="small" fullWidth value={specialist} onChange={(e) => setSpecialist(e.target.value)} sx={{ background: "rgba(var(--input-bg), .15)" }}>
                      <MenuItem value=""><em>Не выбрано</em></MenuItem>
                      {SPECIALISTS.map((s) => (
                        <MenuItem key={s} value={s}>{s}</MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box component="label" sx={{ fontSize: "14px", fontWeight: "500", lineHeight: "30px", color: "#585858" }}>
                      Удобное время
                    </Box>
                    <TextField size="small" fullWidth value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)} sx={{ background: "rgba(var(--input-bg), .15)" }} />
                  </Grid>
                  {status === "success" && (
                    <Grid size={12}>
                      <Alert severity="success">Заявка отправлена! Мы перезвоним для подтверждения.</Alert>
                    </Grid>
                  )}
                  {status === "error" && (
                    <Grid size={12}>
                      <Alert severity="error">{errorText}</Alert>
                    </Grid>
                  )}
                  <Grid size={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={status === "loading"}
                      startIcon={status === "loading" ? <CircularProgress size={18} color="inherit" /> : null}
                      sx={{ width: { xs: "100%", md: "auto" } }}
                    >
                      {status === "loading" ? "Отправка..." : "Отправить"}
                    </Button>
                  </Grid>
                </Grid>
              </Card>
            </Box>

            {/* FAQ */}
            <Box sx={{ mt: { xs: 6, md: 10 } }}>
              <Typography variant="h2" sx={{ fontSize: { xs: "1.5rem", md: "2rem" }, mb: 4 }}>
                Частые вопросы о вызове врача на дом
              </Typography>
              <Grid container spacing={3}>
                {faq.map((item) => (
                  <Grid size={{ xs: 12, md: 6 }} key={item.q}>
                    <Box
                      sx={{
                        p: 3,
                        height: "100%",
                        border: "1px solid rgba(133,150,167,0.36)",
                        borderRadius: "var(--border-radius)",
                      }}
                    >
                      <Typography
                        component="h3"
                        sx={{ fontWeight: 600, mb: 1, fontSize: 16 }}
                      >
                        {item.q}
                      </Typography>
                      <Typography sx={{ color: "#585858", fontSize: 14 }}>
                        {item.a}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Container>
        </Box>
      </PageLayout>
    </>
  );
};

export default themed(CallDoctorPage);
