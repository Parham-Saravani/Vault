import { ReactNode } from "react";

export type MenuItem = {
  icon: string;
  title: string;
  href: string;
};

export type MenuNavigationButtonProps = {
  iconName: string;
  title: string;
  href: string;
};

export type PageHeaderProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export type StatCardProps = {
  title: string;
  value: string | number;
  description: string;
};

export type MainSectionProps = {
  title: string;
  children?: ReactNode;
};

export type FilesTableItemProps = {
  name: string;
  type: string;
  Owner: string;
  Modified: string;
  Size: string;
};
