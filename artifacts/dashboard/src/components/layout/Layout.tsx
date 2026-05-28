import Sidebar from "./Sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Sidebar />
      <main className="pl-[72px] w-full min-h-screen relative flex">
        <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}
