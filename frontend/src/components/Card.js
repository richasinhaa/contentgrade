export default function Card({ children, className = "" }) {
  return <div className={"bg-white shadow-sm border rounded-lg p-6 " + className}>{children}</div>
}
