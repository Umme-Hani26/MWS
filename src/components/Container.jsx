const Container = ({ children, className }) => {
  return (
    <>
      <div className={`container w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-0 ${className}`}>{children}</div>
    </>
  );
};

export default Container;