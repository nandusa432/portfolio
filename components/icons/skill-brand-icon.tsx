import type { SkillCategory } from "@/types";

/** Brand-colored marks for skill pills */
export function SkillBrandIcon({
  id,
  className = "h-4 w-4",
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.2">
            <ellipse cx="12" cy="12" rx="10" ry="4" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case "next":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <circle cx="12" cy="12" r="10" fill="currentColor" className="text-foreground" />
          <path
            d="M15.5 7.5v9L8.5 7.5H7v9h1.5V9.8L16 18.5H17.5V7.5H15.5z"
            fill="var(--background)"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path
            d="M11.2 10.2H8.8V12h1.1v5.6h1.7V12h1.1v-1.8h-1.5zm4.4 2.4c-.3-.2-.7-.3-1.2-.3-.5 0-.9.1-1.2.4-.3.2-.5.6-.5 1 0 .4.1.7.4.9.3.2.7.4 1.3.5l.5.1c.3.1.5.2.6.3.1.1.1.2.1.4 0 .2-.1.3-.2.4-.2.1-.4.2-.7.2-.4 0-.7-.1-1-.3l-.4-.5-.9.6.3.5c.2.3.5.5.9.6.4.1.8.2 1.2.2.6 0 1.1-.1 1.4-.4.4-.3.5-.7.5-1.1 0-.5-.2-.8-.5-1.1-.3-.2-.8-.5-1.4-.6l-.5-.1c-.2 0-.4-.1-.5-.2-.1-.1-.1-.2-.1-.3 0-.2.1-.3.2-.4.2-.1.4-.2.7-.2.3 0 .6.1.8.2l.3.3.9-.5-.3-.4z"
            fill="#fff"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M11 17.5c0 1.4-.8 2.2-2.2 2.2-1.1 0-1.8-.5-2.2-1.2l1.2-.7c.2.4.5.6.9.6.5 0 .8-.2.8-.9v-4.8H11v4.8zm5.2 2.2c-1.4 0-2.3-.7-2.7-1.6l1.2-.7c.3.5.6.8 1.3.8.5 0 .9-.3.9-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.9-1.1-1.9-2.4 0-1.2.9-2.1 2.3-2.1 1 0 1.7.3 2.2 1.2l-1.2.8c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.3.6.9.9l.4.2c1.3.6 2.1 1.2 2.1 2.5 0 1.4-1.1 2.3-2.4 2.3z"
            fill="#000"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path
            fill="#38BDF8"
            d="M12 6c-2.7 0-4.4 1.3-5 4 1-1.3 2.1-1.8 3.4-1.5.8.2 1.3.7 1.9 1.3C13.2 11 14.1 12 16 12c2.7 0 4.4-1.3 5-4-1 1.3-2.1 1.8-3.4 1.5-.8-.2-1.3-.7-1.9-1.3C14.8 7 13.9 6 12 6zM7 12c-2.7 0-4.4 1.3-5 4 1-1.3 2.1-1.8 3.4-1.5.8.2 1.3.7 1.9 1.3C8.2 17 9.1 18 11 18c2.7 0 4.4-1.3 5-4-1 1.3-2.1 1.8-3.4 1.5-.8-.2-1.3-.7-1.9-1.3C9.8 13 8.9 12 7 12z"
          />
        </svg>
      );
    case "vite":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path fill="#41D1FF" d="M12 2 2.5 20.5h4.2L12 8.8l5.3 11.7h4.2L12 2z" />
          <path fill="#BD34FE" d="M12 8.8 8.7 20.5h6.6L12 8.8z" />
        </svg>
      );
    case "mui":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path fill="#007FFF" d="M2 6.5 12 2l10 4.5v11L12 22 2 17.5v-11zm2.5 1.3v7.9L12 19.3l7.5-3.6V7.8L12 4.2 4.5 7.8z" />
        </svg>
      );
    case "node":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path
            fill="#5FA04E"
            d="M12 1.8 3.5 6.7v10.6L12 22.2l8.5-4.9V6.7L12 1.8zm0 2.3 6.2 3.6v7.2L12 18.5l-6.2-3.6V7.7L12 4.1z"
          />
        </svg>
      );
    case "api":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="#A78BFA" strokeWidth="1.6" />
          <path d="M7 12h10M9 9v6M15 9v6" stroke="#A78BFA" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "django":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <rect width="24" height="24" rx="4" fill="#092E20" />
          <path fill="#fff" d="M9.2 5.5h2.1v9.2c0 2.4-1.2 3.5-3.4 3.5-.7 0-1.5-.1-2.1-.4v-1.9c.4.2 1 .3 1.5.3 1 0 1.5-.5 1.5-1.7V5.5h.4zm5.1 3.3c.7-.4 1.6-.6 2.5-.6 2.4 0 3.7 1.3 3.7 3.8v5.8h-2.1v-5.4c0-1.4-.6-2.1-1.8-2.1-.7 0-1.3.3-1.8.7v6.8h-2.1V7.8h2.1v1z" />
        </svg>
      );
    case "socket":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <circle cx="12" cy="12" r="9" fill="#010101" stroke="#fff" strokeWidth="1" />
          <path fill="#fff" d="M8 9.5h8v1.5H9.8v1.6H15V14H9.8v2.5H8V9.5z" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2" fill="#EA4335" />
          <path d="M3.5 7.5 12 13l8.5-5.5" fill="none" stroke="#fff" strokeWidth="1.6" />
        </svg>
      );
    case "postgres":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <ellipse cx="12" cy="12" rx="8" ry="9" fill="#336791" />
          <path fill="#fff" d="M10.2 7.2c1.4-.5 3.2-.4 4.2.5.7.6.9 1.5.8 2.5-.1 1.3-.8 2.4-1.9 3-.4.2-.5.4-.4.8l.2 1.2c.1.5-.2.8-.7.8h-1.4c-.5 0-.8-.3-.7-.8l.2-1.1c.1-.5-.1-.8-.5-1C9 12.5 8.2 11 8.2 9.5c0-1.2.6-2 2-2.3zm.5 1.6c-.5.2-.7.6-.7 1.2 0 .8.4 1.5 1.2 2 .5.3.8.8.7 1.4l-.1.6h.8l-.1-.7c-.1-.6.2-1.1.7-1.4.9-.5 1.4-1.3 1.5-2.2.1-.7 0-1.2-.4-1.5-.6-.5-1.8-.5-2.9-.1.1 0 .2 0 .3.1z" />
        </svg>
      );
    case "mongo":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path fill="#47A248" d="M12.1 2s3.2 3.4 3.2 8.2c0 3.4-1.4 5.5-2.5 6.6l-.7 4.7-.7-4.7C10.3 15.7 8.9 13.6 8.9 10.2 8.9 5.4 12.1 2 12.1 2z" />
          <path fill="#B8C4C2" d="M12.1 20.8.1-.4" />
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <ellipse cx="12" cy="7" rx="8" ry="3" fill="#00758F" />
          <path fill="#00758F" d="M4 7v5c0 1.7 3.6 3 8 3s8-1.3 8-3V7c0 1.7-3.6 3-8 3S4 8.7 4 7z" />
          <path fill="#00758F" d="M4 12v5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5c0 1.7-3.6 3-8 3s-8-1.3-8-3z" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path fill="#FF9900" d="M6.5 15.2c.4.3 1 .4 1.5.4 1.1 0 1.8-.4 2.3-1.3.5.7 1.3 1.3 2.4 1.3 1.6 0 2.7-1 2.7-2.5 0-1.2-.6-1.9-2.1-2.5l-.7-.3c-.7-.3-1-.5-1-1 0-.4.3-.7.9-.7.6 0 1 .2 1.4.7l1.1-.8c-.6-.7-1.4-1-2.4-1-1.5 0-2.5.9-2.5 2.2 0 1.1.6 1.8 2 2.4l.7.3c.8.3 1.1.6 1.1 1.1 0 .5-.4.8-1.1.8-.7 0-1.3-.3-1.7-1l-1.2.8c.5.9 1.5 1.5 2.8 1.5zm10.1-.1 1.3-.9c-.3-.4-.5-.8-.5-1.3V8.5h-1.6v4.4c0 .8.3 1.6.8 2.2z" />
          <path fill="#252F3E" d="M4.2 18.2c2.8 2.1 6.4 3.2 10 3.2 2.9 0 5.9-.7 8.5-2.2.4-.2.1-.6-.3-.5-3.1 1.3-6.6 1.9-9.9 1.1-3.1-.7-5.9-2.2-8.3-4.3-.3-.3-.7.1-.4.7.1 0 .2.1.4 0z" />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path fill="currentColor" className="text-foreground" d="M12 3 22 21H2L12 3z" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path fill="#F05032" d="M21.2 11.1 12.9 2.8a2 2 0 0 0-2.8 0L8.4 4.5l2.3 2.3a1.5 1.5 0 0 1 1.9 1.9l2.2 2.2a1.5 1.5 0 1 1-.9.9l-2.1-2.1v5.4a1.5 1.5 0 1 1-1.2.1V9.6a1.5 1.5 0 0 1-.8-2L6.5 5.4 2.8 9.1a2 2 0 0 0 0 2.8l8.3 8.3a2 2 0 0 0 2.8 0l8.3-8.3a2 2 0 0 0 0-2.8z" />
        </svg>
      );
    case "cursor":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path fill="currentColor" className="text-foreground" d="M4 3.5 19.5 12 11 14.2 8.8 21 4 3.5z" />
        </svg>
      );
    case "db":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <ellipse cx="12" cy="6" rx="7" ry="2.5" fill="#336791" />
          <path fill="#336791" d="M5 6v4c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6c0 1.4-3.1 2.5-7 2.5S5 7.4 5 6zm0 6v4c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-4c0 1.4-3.1 2.5-7 2.5S5 13.4 5 12z" />
        </svg>
      );
    case "openai":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path
            fill="currentColor"
            className="text-foreground"
            d="M21.5 10.2a5 5 0 0 0-.4-4.7 5.1 5.1 0 0 0-5.5-2.4A5.1 5.1 0 0 0 7.2 1.5 5 5 0 0 0 2.6 5a5 5 0 0 0-.7 3.8A5 5 0 0 0 2.4 14a5.1 5.1 0 0 0 5.5 2.4 5.1 5.1 0 0 0 8.4 1.6A5 5 0 0 0 21.4 15a5 5 0 0 0 .1-4.8z"
          />
        </svg>
      );
    case "claude":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path fill="#D97757" d="M12.8 3.2 16.6 21h-2.6l-.8-3.6H9.3L8.4 21H5.8l3.9-17.8h3.1zm-.6 4.2-1.5 7h3.2l-1.7-7z" />
        </svg>
      );
    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path fill="#8E87EA" d="M12 2c1.5 4.5 5.5 8.5 10 10-4.5 1.5-8.5 5.5-10 10-1.5-4.5-5.5-8.5-10-10 4.5-1.5 8.5-5.5 10-10z" />
        </svg>
      );
    case "prompt":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path
            fill="none"
            stroke="#A78BFA"
            strokeWidth="1.6"
            d="M5 7h9M5 12h14M5 17h11"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <span
          className={`inline-flex items-center justify-center rounded bg-primary/20 text-[10px] font-bold text-primary ${className}`}
        >
          ?
        </span>
      );
  }
}

export const categoryLabels: Record<SkillCategory, string> = {
  Frontend: "Frontend",
  Backend: "Backend",
  Database: "Database",
  Cloud: "Cloud",
  Tools: "Tools",
  AI: "AI / Others",
};
