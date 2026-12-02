import { icons } from "@/assets/icons/icons";

export type IconName = keyof typeof icons;

type IconProps = {
  name: IconName;
  className?: string;
};

export function Icon({ name, className }: IconProps) {
  const IconComponent = icons[name];

  return <IconComponent className={className} aria-hidden="true" />;
}
