import React from "react";

export function LinkedInIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function FacebookIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12.031 2c-5.523 0-10 4.477-10 10 0 1.766.458 3.484 1.332 5.006L2 22l5.129-1.334A9.957 9.957 0 0 0 12.031 22c5.523 0 10-4.477 10-10s-4.477-10-10-10zm5.834 14.167c-.244.686-1.42 1.314-1.969 1.365-.549.052-1.233.078-3.957-1.053-3.27-1.358-5.367-4.689-5.53-4.908-.163-.22-1.328-1.77-1.328-3.376 0-1.606.84-2.398 1.139-2.723.299-.325.651-.407.868-.407.217 0 .434.002.624.012.203.01.474-.078.742.565.27.65.922 2.253 1.003 2.417.081.163.136.353.027.569-.108.217-.163.353-.325.542-.163.19-.344.423-.491.569-.163.163-.333.339-.143.665.19.325.845 1.396 1.815 2.26 1.248 1.112 2.301 1.457 2.627 1.62.325.163.516.136.706-.081.19-.217.814-.949 1.031-1.275.217-.325.434-.271.733-.163.299.108 1.898.895 2.224 1.058.325.163.542.244.624.38.081.136.081.787-.163 1.473z" />
    </svg>
  );
}
