import {
  Bath,
  Briefcase,
  Coffee,
  Heart,
  House,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Presentation,
  ShieldCheck,
  Sparkles,
  SquareParking,
  Tv,
  Users,
  UtensilsCrossed,
  Wifi,
} from 'lucide-react';
import { FacebookIcon, InstagramIcon } from '../components/ui/BrandIcons.jsx';

/**
 * ICON REGISTRY — data files refer to icons by a short string key
 * (e.g. icon: 'wifi'). To use a different Lucide icon, import it above and add
 * a key below. Browse icons at https://lucide.dev/icons
 */
export const icons = {
  wifi: Wifi,
  parking: SquareParking,
  bath: Bath,
  tv: Tv,
  dining: UtensilsCrossed,
  conference: Presentation,
  presentation: Presentation,
  coffee: Coffee,
  users: Users,
  briefcase: Briefcase,
  sparkles: Sparkles,
  heart: Heart,
  leaf: Leaf,
  shield: ShieldCheck,
  pin: MapPin,
  home: House,
  message: MessageCircle,
  phone: Phone,
  mail: Mail,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
};

export function getIcon(name) {
  return icons[name] ?? Sparkles;
}
