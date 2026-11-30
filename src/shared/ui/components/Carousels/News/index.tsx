import React from 'react';
import Slider from "../../Slider";
import { Box, Typography, Skeleton } from "@mui/material";
import { apiUrl } from '@/shared/lib/clinicApi';
import config from '@/shared/config/app.config.json';
import { path } from '@/data/site';
type TNewsItem = { id: number; title: string; image: string | null; url: string; createdAt: string };



const FALLBACK_IMAGE = path('logo.svg')

const CarouselNews = () => {
	const [items, setItems] = React.useState<TNewsItem[]>([])
	const [loading, setLoading] = React.useState(true)

	React.useEffect(() => {
		fetch(apiUrl('news'))
			.then(r => r.json())
			.then((data: TNewsItem[]) => {
				if (Array.isArray(data) && data.length > 0) setItems(data)
			})
			.catch(() => setItems([]))
			.finally(() => setLoading(false))
	}, [])

	const settings = {
		dots: false,
		infinite: true,
		speed: 400,
		slidesToShow: 4,
		slidesToScroll: 1,
		autoplay: false,
		arrows: true,
		variableWidth: false,
		adaptiveHeight: false,
		responsive: [
			{
				breakpoint: 1200,
				settings: { slidesToShow: 3, slidesToScroll: 1, arrows: true }
			},
			{
				breakpoint: 900,
				settings: { slidesToShow: 2, slidesToScroll: 1, arrows: true }
			}
		],
	}

	if (loading) {
		return (
			<Box sx={{ display: 'flex', gap: 2 }}>
				{[1, 2, 3, 4].map(i => (
					<Skeleton key={i} variant="rounded" sx={{
						width: { xs: '100%', md: '25%' },
						height: { xs: 250, md: 320 },
						borderRadius: '26px',
						flexShrink: 0,
						'&:not(:first-of-type)': { display: { xs: 'none', md: 'block' } },
					}} />
				))}
			</Box>
		)
	}

	if (!items.length) return <a href={"https://t.me/" + config.contacts.telegram}>Новости клиники в Telegram</a>;

	const cards = items.map(item => (
		<Box key={item.id} component="a" href={item.url} target="_blank" rel="noopener noreferrer" sx={{ textDecoration: 'none' }}>
			<Box
				component="figure"
				className="imageWrap"
				sx={{
					outline: 'none',
					height: { xs: '250px', md: '320px' },
					maxHeight: '400px',
					borderRadius: '26px',
					overflow: 'hidden',
					background: `url(${item.image || FALLBACK_IMAGE}) no-repeat center`,
					backgroundSize: 'cover',
					margin: 0,
					cursor: 'pointer',
				}}
			>
				<Box
					sx={{
						background: 'rgba(0, 0, 0, 0.3)',
						display: 'flex',
						alignItems: 'end',
						width: '100%',
						height: '100%'
					}}
				>
					<Box
						component="figcaption"
						sx={{
							padding: { xs: '0 20px 15px 20px', md: '0 40px 20px 40px' },
							width: '100%',
							color: 'white'
						}}
					>
						<Typography sx={{ fontSize: '12px', opacity: 0.8, mb: 0.5 }}>
							{new Date(item.createdAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
						</Typography>
						<Typography variant="h6" sx={{ mb: 1, fontSize: { xs: '1rem', md: '1.25rem' }, overflowWrap: 'anywhere' }}>
							{item.title.length > 80 ? item.title.slice(0, 80) + '…' : item.title}
						</Typography>
					</Box>
				</Box>
			</Box>
		</Box>
	))

	return (
		<Box sx={{ width: '100%', minWidth: 0 }}>
			<Box sx={{
				display: { xs: 'grid', md: 'none' },
				gridAutoFlow: 'column',
				gridAutoColumns: items.length > 1 ? '88%' : '100%',
				gap: 2,
				overflowX: 'auto',
				scrollSnapType: 'x mandatory',
				pb: 1,
				'& > a': { minWidth: 0, scrollSnapAlign: 'start' }
			}}>
				{cards}
			</Box>
			<Box sx={{
				display: { xs: 'none', md: 'block' },
				'& .slick-list': { margin: '0 -10px' },
				'& .slick-slide': { padding: '0 10px' }
			}}>
				<Slider {...settings}>{cards}</Slider>
			</Box>
		</Box>
	)
}

export default CarouselNews;
