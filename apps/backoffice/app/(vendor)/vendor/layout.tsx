
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
  // return (
  //   <SidebarProvider
  //     style={
  //       {
  //         "--sidebar-width": "calc(var(--spacing) * 72)",
  //         "--header-height": "calc(var(--spacing) * 12)",
  //       } as React.CSSProperties
  //     }
  //   >
  //     <AppSidebar />
  //     <SidebarInset>
  //       <SiteHeader />
  //       <div className="flex flex-1 flex-col">
  //         <div className="@container/main flex flex-1 flex-col gap-2 pt-1">
  //           <section className="pt-4 px-4 lg:px-6">{children}</section>
  //         </div>
  //       </div>
  //     </SidebarInset>
  //   </SidebarProvider>
  // );
}
