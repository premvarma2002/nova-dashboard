interface ProgressChartProps {
  percentage: number;
  label?: string;
}

export function ProgressChart({ percentage, label = "Target Sales" }: ProgressChartProps) {
  // SVG circle properties
  const size = 316;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-[19px] p-4 pb-[18px] rounded-xl bg-white">
      <svg width={size} height="161" viewBox="0 0 316 161" className="h-[161px]">
        <defs>
          {/* Background Circle Gradient */}
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5F2FF" />
            <stop offset="100%" stopColor="#F5F2FF" />
          </linearGradient>
        </defs>

        {/* Background Arc (Light Purple) */}
        <path
          d="M294 148C294 130.272 290.482 112.717 283.648 96.3378C276.813 79.9588 266.795 65.0765 254.167 52.5406C241.538 40.0047 226.545 30.0607 210.045 23.2763C193.545 16.4919 175.86 13 158 13C140.14 13 122.455 16.4919 105.955 23.2763C89.4548 30.0606 74.4623 40.0047 61.8335 52.5406C49.2047 65.0765 39.187 79.9588 32.3524 96.3377C25.5177 112.717 22 130.272 22 148"
          stroke="#DDD4FF"
          strokeWidth={strokeWidth}
          strokeDasharray="1 4"
          fill="none"
        />

        {/* Progress Arc (Purple) */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M157.654 24.8457C141.507 24.8457 125.517 28.0461 110.598 34.2642C95.6799 40.4823 82.1245 49.5963 70.7064 61.0858C59.2882 72.5753 50.2308 86.2154 44.0514 101.227C37.8719 116.239 34.6914 132.329 34.6914 148.577C34.6914 155.438 29.164 161 22.3457 161C15.5273 161 10 155.438 10 148.577C10 129.066 13.8192 109.745 21.2395 91.7191C28.6598 73.6929 39.536 57.3139 53.247 43.5172C66.9579 29.7206 83.2352 18.7765 101.149 11.3098C119.064 3.84306 138.264 0 157.654 0C164.473 0 170 5.5619 170 12.4228C170 19.2838 164.473 24.8457 157.654 24.8457Z"
          fill="#A280FF"
        />

        {/* Center Text */}
        <text
          x="158"
          y="111.455"
          fill="#A280FF"
          fontSize="48"
          fontWeight="600"
          textAnchor="middle"
          letterSpacing="-0.03em"
        >
          {percentage}%
        </text>
        <text
          x="158"
          y="132.727"
          fill="#BBBBBB"
          fontSize="13"
          fontWeight="600"
          textAnchor="middle"
          letterSpacing="-0.01em"
        >
          {label}
        </text>
      </svg>

      {/* See Details Button */}
      <button className="flex items-center justify-center gap-1 h-11 px-5 py-3.5 rounded-xl border border-brand-gray-200 bg-white w-full hover:bg-gray-50 transition-colors">
        <span className="text-[13px] font-medium leading-4 tracking-[-0.13px] text-brand-primary-400">
          See Details
        </span>
      </button>
    </div>
  );
}
