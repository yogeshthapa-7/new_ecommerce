"use client";
// Temporarily commented to fix build - these components need to be created
// import { DataTable } from "@/components/data-table";

// import dynamic from "next/dynamic";

// const ChartAreaInteractive = dynamic(
//   () =>
//     import("@/components/chart-area-interactive").then((mod) => ({
//       default: mod.ChartAreaInteractive,
//     })),
//   {
//     ssr: false,
//     loading: () => <div>Loading chart...</div>,
//   }
// );

export default function Page() {
  return (
    <>
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <h1>Hi</h1>
            {/* <SectionCards /> */}
            <div className="px-4 lg:px-6">{/* <ChartAreaInteractive /> */}</div>
            {/* <DataTable data={data} /> */}
          </div>
        </div>
      </div>
    </>
  );
}
