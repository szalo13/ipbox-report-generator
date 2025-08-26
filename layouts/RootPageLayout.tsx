import { Inter } from "next/font/google";
import "../app/globals.css";
import classNames from "classnames";

const inter = Inter({ subsets: ["latin"] });

export default function RootPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={classNames([inter.className, "bg-white"])}>{children}</div>
  );
}
