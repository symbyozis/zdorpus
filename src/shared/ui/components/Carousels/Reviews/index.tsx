import React from 'react';
import { Box, Typography, Grid } from "@mui/material";

const CarouselReviews = () => {
	const reviews = [
		{
			id: 1,
			image: 'https://placehold.co/900', // TODO: фото пациента
			name: 'Зухра Сурхоева',
			department: 'Терапия',
			text: 'Очень довольна клиникой. Всё чётко и без лишнего ожидания. Врач внимательно выслушала, назначила нужные анализы — результаты получила в тот же день.'
		},
		{
			id: 2,
			image: 'https://placehold.co/900', // TODO: фото пациента
			name: 'Зарета Оздоева',
			department: 'Гинекология',
			text: 'Хожу в «Здоровье+» уже несколько лет. Нравится, что здесь можно и проконсультироваться, и сдать анализы, и сделать УЗИ — не надо ехать в разные места.'
		},
		{
			id: 3,
			image: 'https://placehold.co/900', // TODO: фото пациента
			name: 'Лейла Куштова',
			department: 'УЗИ-диагностика',
			text: 'Делала УЗИ в этой клинике. Оборудование современное, специалист всё подробно объяснила. Осталась очень довольна — рекомендую всем знакомым.'
		},
		{
			id: 4,
			image: 'https://placehold.co/900', // TODO: фото пациента
			name: 'Рая Костоева',
			department: 'Терапия',
			text: 'Клиника работает уже 26 лет — и это чувствуется в уровне врачей и сервиса. Приятная атмосфера, вежливый персонал, никаких очередей.'
		},
		{
			id: 5,
			image: 'https://placehold.co/900', // TODO: фото пациента
			name: 'Марет Галаева',
			department: 'Лабораторная диагностика',
			text: 'Сдавала анализы несколько раз. Результаты всегда приходят быстро. Лаборатория работает чётко, персонал профессиональный и аккуратный.'
		},
		{
			id: 6,
			image: 'https://placehold.co/900', // TODO: фото пациента
			name: 'Алина Галаева',
			department: 'Урология',
			text: 'Муж ходил к урологу — говорит, что впервые нашёл врача, который действительно выслушал и объяснил всё понятно. Будем обращаться ещё.'
		},
	]
  return (
    <Box className="review-list" aria-label="Отзывы" tabIndex={0}>
      {reviews.map(review => (
        <Grid key={review.id} container spacing={3} alignItems="center">
          <Grid size={{ xs: 12, md: 5 }} sx={{ order: { xs: 2, md: 1 }, textAlign: { xs: 'center', md: 'right' } }}>
            <Typography variant="h4" sx={{ fontSize: { xs: '1.5rem', md: '2.125rem' } }}>{review.name}</Typography>
            <Typography variant="h6" sx={{ color: '#8596A7', mt: 1, mb: { xs: 2, md: 4 } }}>{review.department}</Typography>
            <Typography sx={{ fontSize: 14 }}>{review.text}</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }} sx={{ order: { xs: 1, md: 2 } }}>
            <Box className="review-photos">{reviews.map(person =>
              <Box key={person.id} component="img" src={person.image} alt="" loading="lazy" />
            )}</Box>
          </Grid>
        </Grid>
      ))}
    </Box>
  );
};
export default CarouselReviews;
