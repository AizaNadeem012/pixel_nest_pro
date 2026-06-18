export default function LenisProvider({ children }) {
  // Simple provider that just passes children through
  // Can be enhanced later with smooth scrolling if needed
  return <div>{children}</div>;
}