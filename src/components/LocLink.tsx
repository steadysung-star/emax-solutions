import { Link } from "@tanstack/react-router";
import { useLocale, withLocale } from "@/lib/i18n";

type Props = {
  to: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

export function LocLink({ to, className, children, onClick }: Props) {
  const locale = useLocale();
  const href = withLocale(to, locale);
  return (
    <Link to={href as never} resetScroll className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
