import { Link } from 'react-router-dom'

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
      <svg
        width="70"
        height="45"
        viewBox="0 0 140 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* Red background */}
        <rect x="0" y="0" width="140" height="60" fill="#DC2626" rx="4" />
        
        {/* Gray bottom area with wavy top border */}
        <path
          d="M 0 40 Q 20 35, 40 40 T 80 38 T 120 40 T 140 38 L 140 90 L 0 90 Z"
          fill="#6B7280"
        />
        
        {/* Gray shapes extending upward from bottom - forming head/body */}
        <path
          d="M 30 45 L 25 55 L 35 60 L 50 58 L 55 50 L 45 45 Z"
          fill="#6B7280"
        />
        <path
          d="M 85 45 L 80 55 L 90 60 L 105 58 L 110 50 L 100 45 Z"
          fill="#6B7280"
        />
        
        {/* Left eye - gray C shape */}
        <path
          d="M 35 25 Q 30 25, 30 30 Q 30 35, 35 35"
          fill="none"
          stroke="#6B7280"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="35" cy="30" r="8" fill="#DC2626" />
        
        {/* Right eye - gray C shape */}
        <path
          d="M 90 25 Q 85 25, 85 30 Q 85 35, 90 35"
          fill="none"
          stroke="#6B7280"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="90" cy="30" r="8" fill="#DC2626" />
        
        {/* Left arm/hook extension */}
        <path
          d="M 25 50 Q 15 48, 12 55 Q 10 60, 15 65"
          fill="none"
          stroke="#6B7280"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex items-baseline">
        <span className="text-2xl font-bold text-red-600 tracking-tight">LCV</span>
        <span className="text-2xl font-bold text-gray-600 ml-1 tracking-tight">DIESEL</span>
      </div>
    </Link>
  )
}

export default Logo
