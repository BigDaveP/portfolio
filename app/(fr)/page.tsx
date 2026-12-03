import {HomePage} from '@/components/home-page';
import {buildMetadata} from '@/lib/seo';

export const metadata=buildMetadata('fr');

export default function FrenchHome(){
  return <HomePage locale="fr"/>;
}
