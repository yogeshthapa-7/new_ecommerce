import { LoaderOne } from "@lapsi/ui/components/loader";

export default function Loading() {
  return (
    <div className="absolute inset-0 m-auto h-16 w-16">
      <LoaderOne />
    </div>
  );
}
