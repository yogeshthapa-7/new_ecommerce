"use client";

import { usePathname } from "next/navigation";

interface CategoryWiseNewsNavigationProps {
  id: number;
}

export function CategoryWiseNews({
  id = 0
}: CategoryWiseNewsNavigationProps) {
  debugger;
  const pathname = usePathname();

  return (
    <h1>hello category wise list page = {id}</h1>
  );
}
