import Link from "next/link";

type LogoProps = {
  href?: string;
  compact?: boolean;
};

export function Logo({ href = "/", compact = false }: LogoProps) {
  const content = (
    <span className="logo" aria-label="Savari">
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 96 96" role="img">
          <rect width="96" height="96" rx="20" />
          <path
            className="logo__orbit logo__orbit--a"
            d="M70.7 19.8C60.1 13.9 45.1 14.6 33.8 21.4C22.5 28.2 18.1 39.6 24.1 46.7C30.1 53.8 44.1 53.9 55.4 47C64.2 41.7 68.8 33.5 67.1 26.9"
          />
          <path
            className="logo__orbit logo__orbit--b"
            d="M25.3 76.2C35.9 82.1 50.9 81.4 62.2 74.6C73.5 67.8 77.9 56.4 71.9 49.3C65.9 42.2 51.9 42.1 40.6 49C31.8 54.3 27.2 62.5 28.9 69.1"
          />
          <path
            className="logo__letter"
            d="M37.5 59.2C40.8 62.6 45.3 64.3 50.8 64.3C57.3 64.3 61.6 61.6 61.6 57.1C61.6 52.8 58.1 51 50.1 49.5C40.7 47.8 35.3 44.2 35.3 36.8C35.3 29.8 41.4 24.8 50.2 24.8C57.1 24.8 62.5 27.2 66.4 31.7L59.5 38.1C56.8 35.1 53.6 33.7 49.8 33.7C45.7 33.7 43.4 35.4 43.4 38.1C43.4 40.8 46.4 42.1 53.4 43.5C63.8 45.5 70 49.2 70 57.3C70 66.2 62.7 73.2 50.7 73.2C42.6 73.2 36 70.5 31.7 65.5L37.5 59.2Z"
          />
          <circle className="logo__node logo__node--a" cx="72" cy="20" r="4.2" />
          <circle className="logo__node logo__node--b" cx="24" cy="76" r="4.2" />
        </svg>
      </span>
      {!compact ? <span className="logo__word">Savari</span> : null}
    </span>
  );

  return (
    <Link className="logo-link" href={href}>
      {content}
    </Link>
  );
}
