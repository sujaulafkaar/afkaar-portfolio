export default function AmbientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle architectural grid */}
      <div className="bg-luxury-grid absolute inset-0 opacity-75" />

      {/* Top-right royal violet ambient aura */}
      <div
        className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full blur-[130px] opacity-25 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(113,55,168,0.85) 0%, rgba(33,16,47,0.35) 55%, transparent 75%)',
        }}
      />

      {/* Mid-left butter yellow & lavender glow */}
      <div
        className="absolute top-[36%] -left-40 h-[28rem] w-[28rem] rounded-full blur-[140px] opacity-20 dark:opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(245,223,145,0.6) 0%, rgba(216,180,254,0.3) 50%, transparent 75%)',
        }}
      />

      {/* Bottom violet glow */}
      <div
        className="absolute -bottom-32 right-[18%] h-[26rem] w-[26rem] rounded-full blur-[130px] opacity-20 dark:opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(113,55,168,0.75) 0%, rgba(33,16,47,0.2) 60%, transparent 78%)',
        }}
      />
    </div>
  );
}
