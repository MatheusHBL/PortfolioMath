export default function Background() {
  return (
    <>
      {/* Noise overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[999]"
        style={{
          opacity: 0.025,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
      {/* Gold glow */}
      <div
        className="fixed top-[10vh] left-1/2 -translate-x-1/2 pointer-events-none w-[600px] h-[600px]"
        style={{
          background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)',
        }}
      />
      {/* Red glow */}
      <div
        className="fixed bottom-[10vh] right-[5vw] pointer-events-none w-[400px] h-[400px]"
        style={{
          background: 'radial-gradient(circle, rgba(239,68,68,0.05) 0%, transparent 70%)',
        }}
      />
    </>
  )
}
