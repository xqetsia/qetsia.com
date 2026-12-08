// The QN logo, drawn as a mask so it takes the theme color:
// black in light mode, yellow accent in dark mode.
export default function Logo({ className = "", id }: { className?: string; id?: string }) {
  return (
    <span
      id={id}
      role="img"
      aria-label="Qetsia Nkulu"
      className={`block bg-fg dark:bg-accent ${className}`}
      style={{
        WebkitMaskImage: "url(/logo/qn-logo-black.svg)",
        maskImage: "url(/logo/qn-logo-black.svg)",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  )
}
