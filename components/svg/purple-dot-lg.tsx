import React from "react";

interface PurpleDotIconLgProps extends React.SVGProps<SVGSVGElement> {}

const PurpleDotIconLg: React.FC<PurpleDotIconLgProps> = (props) => {
  return (
    <svg
      className="absolute top-2 left-2 w-4 h-4"
      viewBox="0 0 22 23"
      fill="none"
    >
      <g filter="url(#filter0_dd_3901_701_desktop)">
        <circle
          cx="11"
          cy="10.5"
          r="8"
          fill="url(#paint0_linear_3901_701_desktop)"
        />
      </g>
      <defs>
        <filter
          id="filter0_dd_3901_701_desktop"
          x="0"
          y="0.5"
          width="22"
          height="22"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.06 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_3901_701_desktop"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="1" />
          <feGaussianBlur stdDeviation="1.5" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="effect1_dropShadow_3901_701_desktop"
            result="effect2_dropShadow_3901_701_desktop"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect2_dropShadow_3901_701_desktop"
            result="shape"
          />
        </filter>
        <linearGradient
          id="paint0_linear_3901_701_desktop"
          x1="7"
          y1="18.5"
          x2="15"
          y2="2.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#53389E" />
          <stop offset="1" stopColor="#6941C6" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default PurpleDotIconLg;
