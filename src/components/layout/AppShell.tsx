import type { ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
};

export const AppShell = ({ children }: AppShellProps) => {
  return (
    <div className="page-shell">
      <div className="page-shell__ornament page-shell__ornament--top" aria-hidden="true" />
      <main className="page-shell__card">{children}</main>
      <div className="page-shell__ornament page-shell__ornament--bottom" aria-hidden="true" />
    </div>
  );
};
