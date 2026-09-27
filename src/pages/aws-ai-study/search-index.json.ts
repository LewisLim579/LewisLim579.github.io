import { searchEntries } from '../../lib/aws-study';
export const prerender = true;
export function GET() {
  return new Response(JSON.stringify(searchEntries()), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
