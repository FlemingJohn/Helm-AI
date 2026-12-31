import type { HelmWheelMarkProps } from "../../interfaces/helmLogo";
import "../../styles/HelmWheelMark.css";

export const HelmWheelMark = ({ motion = "steer" }: HelmWheelMarkProps) => (
  <svg className={`helm-wheel-mark helm-wheel-mark-${motion}`} viewBox="64 -4 272 272" fill="none" aria-hidden="true">
    <clipPath id="helm-wheel-mark-clip">
      <path d="M0 0 H400 V214 H0 Z M194 90 H206 V103 H218 V117 H206 V121 H220 Q237 121 237 136 V160 H261 L246.8 214 H153.2 L139 160 H163 V136 Q163 121 180 121 H194 V117 H182 V103 H194 Z" clipRule="evenodd" />
    </clipPath>
    <g clipPath="url(#helm-wheel-mark-clip)">
      <g className="helm-wheel-mark-wheel" fill="currentColor" stroke="currentColor">
        <path d="M242.3 211.5 A90 90 0 1 0 157.7 211.5" fill="none" strokeWidth="9" />
        <path d="M231.3 202.3 A77 77 0 1 0 168.7 202.3" fill="none" strokeWidth="3" />
        <line x1="200.0" y1="86.0" x2="200.0" y2="28.0" strokeWidth="6" strokeLinecap="round" />
        <line x1="200.0" y1="28.0" x2="200.0" y2="6.0" strokeWidth="11" strokeLinecap="round" />
        <circle cx="200.0" cy="4.0" r="6.5" stroke="none" />
        <line x1="167.5" y1="99.5" x2="126.5" y2="58.5" strokeWidth="6" strokeLinecap="round" />
        <line x1="126.5" y1="58.5" x2="110.9" y2="42.9" strokeWidth="11" strokeLinecap="round" />
        <circle cx="109.5" cy="41.5" r="6.5" stroke="none" />
        <line x1="232.5" y1="99.5" x2="273.5" y2="58.5" strokeWidth="6" strokeLinecap="round" />
        <line x1="273.5" y1="58.5" x2="289.1" y2="42.9" strokeWidth="11" strokeLinecap="round" />
        <circle cx="290.5" cy="41.5" r="6.5" stroke="none" />
        <line x1="154.0" y1="132.0" x2="96.0" y2="132.0" strokeWidth="6" strokeLinecap="round" />
        <line x1="96.0" y1="132.0" x2="74.0" y2="132.0" strokeWidth="11" strokeLinecap="round" />
        <circle cx="72.0" cy="132.0" r="6.5" stroke="none" />
        <line x1="246.0" y1="132.0" x2="304.0" y2="132.0" strokeWidth="6" strokeLinecap="round" />
        <line x1="304.0" y1="132.0" x2="326.0" y2="132.0" strokeWidth="11" strokeLinecap="round" />
        <circle cx="328.0" cy="132.0" r="6.5" stroke="none" />
      </g>
    </g>
    <g className="helm-wheel-mark-ship" fill="currentColor">
      <path d="M146 167 H254 L241 212 Q200 232 159 212 Z M154 178.5 H246 V181.5 H154 Z M198.5 186 H201.5 V216 H198.5 Z" fillRule="evenodd" />
      <path d="M170 163 V138 Q170 128 180 128 H220 Q230 128 230 138 V163 Z M177 137 H190 V150 H177 Z M193.5 137 H206.5 V150 H193.5 Z M210 137 H223 V150 H210 Z" fillRule="evenodd" />
      <path d="M200 128 V100 M189 110 H211" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="200" cy="98" r="3.5" />
    </g>
    <g className="helm-wheel-mark-waves" fill="currentColor">
      <path d="M104 226 C132 212 160 232 200 224 C240 216 268 234 296 222 L296 230 C268 244 240 228 200 236 C160 244 132 224 104 236 Z" />
      <path d="M126 246 C152 236 176 252 200 246 C224 240 248 254 274 244 L274 250 C248 260 224 248 200 254 C176 260 152 244 126 252 Z" />
    </g>
  </svg>
);
