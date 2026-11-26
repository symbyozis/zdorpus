import { Link } from '@mui/material';
import config from '@/shared/config/app.config.json';
export default function CarouselNews(){
  return <Link href={'https://t.me/'+config.contacts.telegram}>Новости клиники в Telegram</Link>;
}
