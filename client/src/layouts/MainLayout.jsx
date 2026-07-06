const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-x-hidden">
      {children}
    </div>
  );
};

export default MainLayout;