import {handleContact,publicOrigin} from '@/lib/contact';

export const dynamic='force-dynamic';

export function POST(request:Request){
  return handleContact(request,process.env,publicOrigin(request));
}
