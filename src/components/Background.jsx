import React from 'react';

export default function Background() {
  return (
    <div className="fixed inset-0 -z-50 w-full h-full overflow-hidden bg-[#0B0F19] pointer-events-none">
      {/* Glow ambient radial base */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(99,102,241,0.15),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_60%,rgba(16,185,129,0.08),transparent_50%)]" />

      {/* Floating Blobs */}
      <div className="absolute top-[10%] left-[5%] w-[35rem] h-[35rem] rounded-full bg-indigo-500/10 blur-[120px] animate-float-slow" />
      <div className="absolute top-[40%] right-[10%] w-[40rem] h-[40rem] rounded-full bg-emerald-500/5 blur-[150px] animate-float-medium" />
      <div className="absolute bottom-[15%] left-[20%] w-[30rem] h-[30rem] rounded-full bg-indigo-600/5 blur-[100px] animate-float-slow" />

      {/* Soft noise overlay for texture */}
      <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
    </div>
  );
}
