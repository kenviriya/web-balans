const DashboardLayout = ({children}: {children: React.ReactNode}) => {
  return (
    <div className="min-h-[75vh] bg-[#f8f7f4] px-[10%]">
      <main className="h-full">{children}</main>
    </div>
  );
};

export default DashboardLayout;
