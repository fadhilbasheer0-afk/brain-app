"use client";

import Image from 'next/image';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/IMG-20260218-WA0011.jpg"
        alt="BRAIN Logo"
        width={32}
        height={32}
        className="rounded-lg"
      />
      <span className="font-bold text-xl text-blue-600">BRAIN</span>
    </div>
  );
}
