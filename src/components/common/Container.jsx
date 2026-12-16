export default function Container({ as: Element = 'div', className = '', children, ...props }) {
  return <Element className={`container-x ${className}`} {...props}>{children}</Element>
}
