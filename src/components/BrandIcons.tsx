import Image from "next/image";

export function ChromeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <Image
      src="/icons/chrome.svg"
      alt=""
      width={24}
      height={24}
      aria-hidden="true"
      className={className}
    />
  );
}

export function ChromeWebStoreIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <Image
      src="/icons/chrome-web-store.svg"
      alt=""
      width={24}
      height={21}
      aria-hidden="true"
      className={className}
    />
  );
}
