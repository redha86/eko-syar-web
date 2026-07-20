import { Link } from "react-router-dom";

interface Props {
  text: string;
  linkText: string;
  to: string;
}

export default function AuthFooter({
  text,
  linkText,
  to,
}: Props) {
  return (
    <p className="mt-6 text-center text-sm text-slate-600">
      {text}

      <Link
        to={to}
        className="
          ml-2
          font-semibold
          text-[#7d1c27]
          hover:underline
        "
      >
        {linkText}
      </Link>
    </p>
  );
}