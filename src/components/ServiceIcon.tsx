import {
  Activity,
  Box,
  Brain,
  Factory,
  Network,
  Radio,
} from 'lucide-react';
import { ServiceData } from '../types';

interface ServiceIconProps {
  name: ServiceData['iconName'];
  className?: string;
}

export function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  switch (name) {
    case 'box':
      return <Box className={className} aria-hidden="true" />;
    case 'analytics':
      return <Activity className={className} aria-hidden="true" />;
    case 'network':
      return <Network className={className} aria-hidden="true" />;
    case 'sensors':
      return <Radio className={className} aria-hidden="true" />;
    case 'factory':
      return <Factory className={className} aria-hidden="true" />;
    case 'brain':
      return <Brain className={className} aria-hidden="true" />;
  }
}
