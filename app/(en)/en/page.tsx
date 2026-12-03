import {HomePage} from '@/components/home-page';
import {buildMetadata} from '@/lib/seo';

export const metadata=buildMetadata('en');

export default function EnglishHome(){
  return <HomePage locale="en"/>;
}
