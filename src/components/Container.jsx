export default function Container({ className = '', children }) {
  return (
    <div className="px-5 md:px-8">
      <div className={`mx-auto max-w-content ${className}`}>{children}</div>
    </div>
  )
}