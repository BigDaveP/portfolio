import type {ReactNode} from 'react';
import {RootDocument} from '@/components/root-document';

export {viewport} from '@/lib/viewport';

export default function FrenchLayout({children}:{children:ReactNode}){
  return <RootDocument locale="fr">{children}</RootDocument>;
}
