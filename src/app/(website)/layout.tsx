
import type { ReactNode } from "react";

export default function WebsiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Public Navbar will be added here */}

      <main className="flex-1">
        {children}
      </main>

      {/* Public Footer will be added here */}
    </div>
  );
}
