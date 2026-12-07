// Het basis-glasoppervlak (Liquid Glass). Alle glazen elementen bouwen hierop.
// as: welk HTML-element ("div", "button", "nav"…); strong: minder doorzichtig.
export default function Glass({ as: Tag = "div", strong = false, className = "", children, ...rest }) {
  return (
    <Tag className={`glass ${strong ? "glass-strong" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
