const Container = ({ children }) => {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  );
};

export default Container;