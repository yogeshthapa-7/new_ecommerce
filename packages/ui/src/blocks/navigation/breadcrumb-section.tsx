import Humanize from "@lapsi/shared/helpers/humanize";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@lapsi/ui/components/breadcrumb";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const BreadcrumbSection = () => {
  const path = usePathname();
  const paths = path.split("/").filter((x) => x);

  const crumbs: React.ReactElement[] = [];
  paths.forEach((value, index, array) => {
    let url = "/" + value;
    if (index > 0) {
      url = "/" + array.slice(0, index + 1).join("/");
      crumbs.push(<BreadcrumbSeparator key={index}>/</BreadcrumbSeparator>);
    }

    if (path != url)
      crumbs.push(
        <BreadcrumbItem key={url}>
          <BreadcrumbLink asChild>
            <Link href={url}>{Humanize.TitleCaseWords(value)}</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
      );
    else if (path === url)
      crumbs.push(
        <BreadcrumbItem key={url}>
          <BreadcrumbPage>
            {isNaN(Number(value)) ? Humanize.TitleCase(value) : "Details"}
          </BreadcrumbPage>
        </BreadcrumbItem>
      );
  });

  return (
    <Breadcrumb className="mb-2.5">
      <BreadcrumbList>
        <BreadcrumbItem key={"/"}>
          <BreadcrumbLink asChild>
            <Link href="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        {crumbs}
      </BreadcrumbList>
    </Breadcrumb>
  );
};
