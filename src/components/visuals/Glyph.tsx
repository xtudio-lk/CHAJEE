import type { Visual, GoalId } from "@/data/services";

/** Minimal custom line glyphs (24px grid) for services and goals. */
const paths: Record<Visual | GoalId, React.ReactNode> = {
  chart: <path d="M3 17l5-5 4 3 8-9M15 6h5v5" />,
  cart: <><path d="M3 4h2.5l2.2 10.5h10.6L20.5 7H7" /><circle cx="9.5" cy="19" r="1.3" /><circle cx="17" cy="19" r="1.3" /></>,
  funnel: <path d="M4 5h16l-6 7.5V19l-4-2v-4.5L4 5Z" />,
  chat: <><path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.7l-3.9.8Z" /><path d="M9 11h6M9 14h3.5" /></>,
  dm: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.8" /><circle cx="17" cy="7" r="0.6" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5 5" /></>,
  rocket: <><path d="M12 15c-1.5-1.5-2.6-3.3-3-5.5C10.5 5.6 14 3.5 20 4c.5 6-1.6 9.5-5.5 11-2.2-.4-1-.5-2.5 0Z" /><path d="M9 10.5 5.5 11 4 14l3.5.5M13.5 15l-.5 3.5L10 20l-.5-3.5M5 19c.5-2 1.5-3 3-3" /></>,
  timer: <><circle cx="12" cy="13" r="7.5" /><path d="M12 9v4l2.5 2M10 2.5h4" /></>,
  posts: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
  pixel: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="0.8" /></>,
  audit: <><path d="M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" /><rect x="8" y="2.5" width="8" height="3.5" rx="1" /><path d="m8.5 13.5 2.5 2.5 4.5-5" /></>,
  palette: <><path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-.9 2-1.8 0-1.4-1.4-1.7-1.4-3 0-1 .8-1.7 1.8-1.7H17a3.5 3.5 0 0 0 3.5-3.5c0-3.9-3.8-7-8.5-7Z" /><circle cx="8" cy="11" r="1" /><circle cx="11" cy="7.5" r="1" /><circle cx="15.5" cy="8.5" r="1" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2" /></>,
  brand: <><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></>,
  ai: <><path d="M12 3.5 13.8 9l5.7 1.7-5.7 1.8L12 18l-1.8-5.5-5.7-1.8L10.2 9 12 3.5Z" /><path d="M19 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" /></>,
  video: <><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="m10.5 9.5 4 2.5-4 2.5v-5Z" /></>,
  mentor: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20.5c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></>,
  sales: <><path d="M3 4h2.5l2.2 10.5h10.6L20.5 7H7" /><circle cx="9.5" cy="19" r="1.3" /><circle cx="17" cy="19" r="1.3" /></>,
  enquiries: <><rect x="4" y="3.5" width="16" height="17" rx="2.5" /><path d="M8 8.5h8M8 12h8M8 15.5h5" /></>,
  messages: <><path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.7l-3.9.8Z" /><path d="M9 11h.01M12 11h.01M15 11h.01" /></>,
  social: <><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" /></>,
  design: <><path d="m14.5 4.5 5 5L9 20H4v-5L14.5 4.5Z" /><path d="m12.5 6.5 5 5" /></>,
  unsure: <><circle cx="12" cy="12" r="8.5" /><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.7M12 17h.01" /></>,
};

export function Glyph({ name, className = "size-6" }: { name: Visual | GoalId; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
