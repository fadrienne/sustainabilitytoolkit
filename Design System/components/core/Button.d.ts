import { ReactNode } from 'react';
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;
