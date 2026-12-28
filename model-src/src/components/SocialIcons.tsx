import { MessageCircle } from 'lucide-react';
import type { SocialPlatformId } from '../data/flowData';

interface SocialIconProps {
  platform: SocialPlatformId;
  className?: string;
}

/**
 * أيقونات منصات التواصل الاجتماعي (SVG داخلية خفيفة وحادة بدون أي روابط خارجية)
 */
export function SocialIcon({ platform, className = 'h-4 w-4' }: SocialIconProps) {
  switch (platform) {
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59c.27 0 .53.04.78.12V9.79a5.7 5.7 0 0 0-.78-.05A5.68 5.68 0 1 0 15.54 15.4V9.02a7.34 7.34 0 0 0 4.3 1.38V7.31a4.28 4.28 0 0 1-3.24-1.49z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.21 8.22C14.37 8.22 13.45 9.23 12.97 9.99V8.5H9.6C9.65 9.48 9.6 19.5 9.6 19.5H12.97V13.36C12.97 13.02 13 12.69 13.1 12.45C13.37 11.78 13.98 11.09 15.02 11.09C16.36 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 21v-7.9h2.66l.4-3.1H13.5V8.03c0-.9.25-1.51 1.54-1.51h1.64V3.75A21.7 21.7 0 0 0 14.3 3.6c-2.36 0-3.98 1.44-3.98 4.09V10H7.65v3.1h2.67V21h3.18z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.1V8.9l5.2 3.1L10 15.1z" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M19 12a7 7 0 1 0-2.6 5.4" />
          <path d="M15.4 10.6c-.2-1.8-1.5-3-3.5-3-2.2 0-3.7 1.5-3.7 3.8 0 2.5 1.5 3.9 3.6 3.9 1.7 0 3.1-1 3.6-2.5.4-1.3.2-2.6-.7-3.4-.9-.8-2.3-.9-3.3-.4" />
        </svg>
      );
    case 'snapchat':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.02 2.5c2.97 0 5.14 2.18 5.14 5.26 0 .7-.06 1.56-.12 2.27.32.16.72.24 1.13.24.33 0 .64.17.75.47.12.34-.05.72-.42.9-.45.22-.97.37-1.45.5-.07.02-.12.09-.1.17.46 1.53 1.53 2.82 3.06 3.35.34.12.55.44.5.79-.05.33-.32.6-.69.68-.69.15-1.39.25-2.06.34-.15.02-.25.13-.3.32-.1.36-.23.7-.54.9-.24.16-.54.18-.84.13-.61-.1-1.26-.21-2.03-.21-.73 0-1.32.11-1.96.24-.63.13-1.32.26-2.08.26-.76 0-1.45-.13-2.08-.26-.64-.13-1.23-.24-1.96-.24-.77 0-1.42.11-2.03.21-.3.05-.6.03-.84-.13-.31-.2-.44-.54-.54-.9-.05-.19-.15-.3-.3-.32-.67-.09-1.37-.19-2.06-.34-.37-.08-.64-.35-.69-.68-.05-.35.16-.67.5-.79 1.53-.53 2.6-1.82 3.06-3.35.02-.08-.03-.15-.1-.17-.48-.13-1-.28-1.45-.5-.37-.18-.54-.56-.42-.9.11-.3.42-.47.75-.47.41 0 .81-.08 1.13-.24-.06-.71-.12-1.57-.12-2.27 0-3.08 2.17-5.26 5.14-5.26z" />
        </svg>
      );
    case 'whatsapp':
    default:
      return <MessageCircle className={className} aria-hidden="true" />;
  }
}
