import Svg, { Circle, Path, Rect } from 'react-native-svg';

function LineIcon({ size, color, strokeWidth = 1.5, children }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </Svg>
  );
}

export function SearchIcon({ size = 18, color }) {
  return (
    <LineIcon size={size} color={color} strokeWidth={2.2}>
      <Circle cx="11" cy="11" r="8" />
      <Path d="M21 21l-4.3-4.3" />
    </LineIcon>
  );
}

export function InstagramIcon({ size = 25, color }) {
  return (
    <LineIcon size={size} color={color}>
      <Rect x="3" y="3" width="18" height="18" rx="5" />
      <Circle cx="12" cy="12" r="4" />
      <Path d="M17 7h.01" />
    </LineIcon>
  );
}

export function FacebookIcon({ size = 25, color }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M14 8V6.5c0-.7.3-1 1.2-1H17V2.2h-2.8C11.2 2.2 10 3.9 10 6.2V8H7.5v3.5H10V22h4V11.5h2.8L17.3 8z" />
    </Svg>
  );
}

export function CloseIcon({ size = 26, color }) {
  return (
    <LineIcon size={size} color={color}>
      <Path d="M5 5l14 14M19 5L5 19" />
    </LineIcon>
  );
}

export function PinIcon({ size = 17, color }) {
  return (
    <LineIcon size={size} color={color}>
      <Path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <Circle cx="12" cy="9.5" r="2.5" />
    </LineIcon>
  );
}

export function PhoneIcon({ size = 17, color }) {
  return (
    <LineIcon size={size} color={color}>
      <Path d="M5 3h3.5l1.5 4.5-2 1.5a12 12 0 0 0 7 7l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />
    </LineIcon>
  );
}

export function MailIcon({ size = 17, color }) {
  return (
    <LineIcon size={size} color={color}>
      <Rect x="3" y="5" width="18" height="14" rx="2" />
      <Path d="m3 7 9 6 9-6" />
    </LineIcon>
  );
}
