import { RequestCookie } from "next/dist/compiled/@edge-runtime/cookies";
import { Dispatch, ReactNode, SetStateAction } from "react";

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
  id?: string;
  name: string;
  type: string;
  owner: string;
  modified: string;
  size: string;
};

export type LayoutProp = {
  children: ReactNode;
};

export type AuthHeaderProps = {
  title: string;
  decription: string;
};

export type AuthInputProps = {
  errorMessage: string;
  error: boolean;
  placeholder: string;
  value: string;
  setState: Dispatch<SetStateAction<string>>;
  type: string;
  label: string;
};

export type ForgotPasswordProps = {
  setCurrentStage: Dispatch<SetStateAction<stage>>;
};

export type stage = "forgotPassword" | "tempPassword" | "updatePassword";

export type signUpData = {
  fullName: string;
  email: string;
  password: string;
  acceptTerms: boolean;
};

export type userData = {
  fullName: string;
  email: string;
  imageurl: string | null;
  subscription: "free" | "premium";
};
export type useUserDataData = {
  userData: userData | null;
  setUserData: (data: userData) => void;
};

export type CreateUserQueryData = {
  fullName: string;
  email: string;
  hashedPassword: string;
};

export type userStorageDataType = {
  files_count: number;
  shared_files: number;
  storage_used: string;
  total_storage: number;
};

export type UploadTableItemType = {
  id: string;
  type: string;
  name: string;
  progress: number;
  speed: string;
  timeLeft: string;
  controller: AbortController;
};
export type UploadTableItemComopnentProps = {
  removeFile: (id: string) => void;
} & UploadTableItemType;

export type FileUploadFunctionType = {
  files: FileList | null;
  setFiles: Dispatch<SetStateAction<UploadTableItemType[]>>;
};

export type createUserFileEndpointType = {
  size: string;
  token: string;
  type: string;
  name: string;
};
export type UpdateUserStorageType = {
  size: string;
  token: string;
  filesCount: number;
};
