export function ChromeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="#FFFFFF" />
      <path
        d="M12 2C8.1 2 4.7 4.2 3 7.5L7.6 15.4C7.2 14.4 7 13.2 7 12C7 9.2 9.2 7 12 7H20.7C19 4 15.7 2 12 2Z"
        fill="#EA4335"
      />
      <path
        d="M3 7.5C2.4 8.8 2 10.4 2 12C2 17 5.7 21.2 10.5 21.9L15.1 14C14.3 15.8 12.5 17 10.5 17C8.9 17 7.6 16.1 6.9 14.8L3 7.5Z"
        fill="#34A853"
      />
      <path
        d="M12 7C14.8 7 17 9.2 17 12C17 13 16.7 13.9 16.2 14.7L11.6 22C11.7 22 11.9 22 12 22C17.5 22 22 17.5 22 12C22 10.2 21.5 8.5 20.7 7H12Z"
        fill="#FBBC05"
      />
      <circle cx="12" cy="12" r="4.8" fill="#FFFFFF" />
      <circle cx="12" cy="12" r="3.6" fill="#4285F4" />
    </svg>
  );
}

export function ChromeWebStoreIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="17" rx="3" fill="#F1F3F4" />
      <path
        d="M2 7C2 5.34315 3.34315 4 5 4H19C20.6569 4 22 5.34315 22 7V8.5H2V7Z"
        fill="#E8EAED"
      />
      <rect x="8.5" y="5.5" width="7" height="1.5" rx="0.75" fill="#9AA0A6" />
      <circle cx="12" cy="14.5" r="5" fill="#FFFFFF" />
      <path
        d="M12 9.5C10 9.5 8.3 10.6 7.5 12.2L9.8 16.2C9.6 15.7 9.5 15.1 9.5 14.5C9.5 13.1 10.6 12 12 12H16.3C15.5 10.5 13.9 9.5 12 9.5Z"
        fill="#EA4335"
      />
      <path
        d="M7.5 12.2C7.2 12.9 7 13.7 7 14.5C7 17 8.9 19.1 11.3 19.4L13.6 15.4C13.2 16.3 12.3 17 11.3 17C10.4 17 9.7 16.5 9.3 15.8L7.5 12.2Z"
        fill="#34A853"
      />
      <path
        d="M12 12C13.4 12 14.5 13.1 14.5 14.5C14.5 15 14.4 15.5 14.1 15.9L11.8 19.5H12C14.8 19.5 17 17.3 17 14.5C17 13.6 16.8 12.7 16.3 12H12Z"
        fill="#FBBC05"
      />
      <circle cx="12" cy="14.5" r="2.2" fill="#FFFFFF" />
      <circle cx="12" cy="14.5" r="1.6" fill="#4285F4" />
    </svg>
  );
}
