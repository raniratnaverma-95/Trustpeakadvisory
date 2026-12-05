import { getService } from '@/content/services';
import NotFound from './NotFound';
import ServicePage from './ServicePage';

export function ServiceBySlug({ slug }: { slug: string }) {
  const service = getService(slug);
  if (!service) return <NotFound />;
  return <ServicePage service={service} />;
}
