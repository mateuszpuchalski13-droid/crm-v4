import { Nav } from './Nav';

export function AppShell({ children }: { children: React.ReactNode }) {
  return <div className="flex"><Nav /><main className="min-h-screen flex-1 p-8">{children}</main></div>;
}
