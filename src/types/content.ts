export interface NavItem {
  href: string;
  label: string;
}

export interface ServiceItem {
  titleLines: string[];
  description: string;
  atlasX: number;
  atlasY: number;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface PrincipleItem {
  title: string;
  description: string;
}

export interface MissionStatement {
  title: string;
  description: string;
}

export interface InquiryPayload {
  name: string;
  email: string;
  message: string;
}

export interface InquiryResponse {
  ok?: boolean;
  error?: string;
}

export type FormSubmissionState = 'idle' | 'pending' | 'success' | 'error';
