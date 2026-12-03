import {contactConfig} from '@/lib/contact';

// Read at request time: the form appears as soon as the Railway variables are set.
export const dynamic='force-dynamic';

export function GET(){
  return contactConfig(process.env);
}
