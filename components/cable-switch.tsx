'use client'

export function CableSwitch() {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark"
      title="Pull the cable"
      onClick={() => document.documentElement.classList.toggle('dark')}
      className="cable absolute -top-8 right-4 flex w-11 flex-col items-center md:right-6"
    >
      <span className="h-28 w-1.5 bg-primary md:h-40" />
      <span className="h-4 w-3.5 rounded-t-sm bg-primary" />
      <span className="flex h-8 w-6 items-end justify-center gap-0.5 rounded-b-sm border border-input bg-card pb-1 shadow-md">
        <span className="h-3 w-0.5 bg-accent" />
        <span className="h-3 w-0.5 bg-input" />
        <span className="h-3 w-0.5 bg-accent" />
        <span className="h-3 w-0.5 bg-input" />
      </span>
    </button>
  )
}
