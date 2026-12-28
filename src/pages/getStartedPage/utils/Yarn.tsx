import * as React from 'react';

interface YarnProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

const Yarn: React.FC<YarnProps> = ({ className, ...props }) => (
  <svg
    viewBox="0 0 256 256"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid"
    aria-hidden="true"
    {...props}
  >
    <circle cx="128" cy="128" r="128" fill="#2C8EBB" />
    <path
      d="M128 60c-18 0-34 10-42 26l-14 4c-8 3-13 11-11 19l4 16c-6 12-7 27-2 41 6 17 20 29 37 33 10 3 21 3 31 0h44c9 0 16-7 16-16 0-7-5-13-11-15-6-2-13-1-19 2l-10-14c10-11 16-26 16-42 0-30-19-54-43-54Zm0 18c15 0 27 16 27 36 0 14-6 27-15 35l-12-17c6-4 10-11 10-19 0-12-9-22-21-22-5 0-9 2-13 4 4-10 13-17 24-17Z"
      fill="#ffffff"
    />
  </svg>
);

export default Yarn;
