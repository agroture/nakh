import { Icons } from '../IconRegistery';

export type IconName = keyof typeof Icons;

export type IconWeight = 'regular' | 'doutone' | 'fill' | 'bulk' | 'twotone';
export type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;
