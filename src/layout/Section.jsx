const Section = ({ children, className = "", id }) => {
  return (
    <section id={id} className={`relative w-full ${className}`}>
      {children}
    </section>
  );
};

export default Section;