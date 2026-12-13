import type { SVGProps } from 'react';

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
  strokeWidth?: number;
}

function createIcon(paths: JSX.Element) {
  return function SvgIcon({ size = 16, strokeWidth = 1.75, ...rest }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...rest}
      >
        {paths}
      </svg>
    );
  };
}

export const IconSearch = createIcon(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.8-3.8" />
  </>,
);

export const IconClose = createIcon(
  <>
    <path d="M18 6L6 18" />
    <path d="M6 6l12 12" />
  </>,
);

export const IconSliders = createIcon(
  <>
    <path d="M4 7h10" />
    <path d="M18 7h2" />
    <circle cx="16" cy="7" r="2" />
    <path d="M4 17h4" />
    <path d="M12 17h8" />
    <circle cx="10" cy="17" r="2" />
  </>,
);

export const IconCheck = createIcon(<path d="M5 12.5l4.5 4.5L19 7.5" />);

export const IconCheckCircle = createIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 12.5l2.5 2.5 4.8-5.2" />
  </>,
);

export const IconAlert = createIcon(
  <>
    <path d="M12 4L3.5 19h17L12 4z" />
    <path d="M12 10v4" />
    <circle cx="12" cy="16.8" r="0.6" fill="currentColor" />
  </>,
);

export const IconBook = createIcon(
  <>
    <path d="M4 5.5A2.5 2.5 0 016.5 3H20v17H6.5A2.5 2.5 0 004 22V5.5z" />
    <path d="M4 18.5A2.5 2.5 0 016.5 16H20" />
  </>,
);

export const IconLayers = createIcon(
  <>
    <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
    <path d="M3 12l9 4.5 9-4.5" />
    <path d="M3 16.5l9 4.5 9-4.5" />
  </>,
);

export const IconBookmark = createIcon(
  <path d="M6 4h12a1 1 0 011 1v16l-7-4-7 4V5a1 1 0 011-1z" />,
);

export const IconTimer = createIcon(
  <>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 1.8" />
    <path d="M9.5 3h5" />
  </>,
);

export const IconShuffle = createIcon(
  <>
    <path d="M16 4h4v4" />
    <path d="M4 18l16-14" />
    <path d="M16 20h4v-4" />
    <path d="M14 14l6 6" />
    <path d="M4 6l5 4.5" />
  </>,
);

export const IconRotate = createIcon(
  <>
    <path d="M4 12a8 8 0 102.3-5.6L4 8.5" />
    <path d="M4 4v4.5h4.5" />
  </>,
);

export const IconArrowLeft = createIcon(
  <>
    <path d="M19 12H5" />
    <path d="M11 6l-6 6 6 6" />
  </>,
);

export const IconArrowRight = createIcon(
  <>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </>,
);

export const IconEye = createIcon(
  <>
    <path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="2.6" />
  </>,
);

export const IconEyeOff = createIcon(
  <>
    <path d="M3 3l18 18" />
    <path d="M10.5 5.6A9.5 9.5 0 0112 5.5c6 0 9.5 6.5 9.5 6.5a15.3 15.3 0 01-3.3 4.2" />
    <path d="M6.4 6.9A15.4 15.4 0 002.5 12s3.5 6.5 9.5 6.5c1.5 0 2.9-.3 4.1-.9" />
  </>,
);

export const IconSun = createIcon(
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.8 4.8l1.4 1.4M17.8 17.8l1.4 1.4M2.5 12h2M19.5 12h2M4.8 19.2l1.4-1.4M17.8 6.2l1.4-1.4" />
  </>,
);

export const IconMoon = createIcon(
  <path d="M20 14.5A8 8 0 119.5 4a6.4 6.4 0 0010.5 10.5z" />,
);

export const IconDownload = createIcon(
  <>
    <path d="M12 4v11" />
    <path d="M7.5 10.5L12 15l4.5-4.5" />
    <path d="M4 19h16" />
  </>,
);

export const IconUpload = createIcon(
  <>
    <path d="M12 15V4" />
    <path d="M7.5 8.5L12 4l4.5 4.5" />
    <path d="M4 19h16" />
  </>,
);

export const IconSpark = createIcon(
  <path d="M12 3l2.2 6.3L20.5 12l-6.3 2.7L12 21l-2.2-6.3L3.5 12l6.3-2.7L12 3z" />,
);

export const IconTree = createIcon(
  <>
    <circle cx="12" cy="5.5" r="2.5" />
    <circle cx="6" cy="17.5" r="2.5" />
    <circle cx="18" cy="17.5" r="2.5" />
    <path d="M10.8 7.7L7.2 15.3M13.2 7.7l3.6 7.6" />
  </>,
);

export const IconPlay = createIcon(<path d="M7 5.5v13l11-6.5-11-6.5z" />);

export const IconPause = createIcon(
  <>
    <path d="M8 5v14" />
    <path d="M16 5v14" />
  </>,
);

export const IconLock = createIcon(
  <>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V7.5a4 4 0 018 0V11" />
  </>,
);

export const IconChevronDown = createIcon(<path d="M6 9l6 6 6-6" />);
