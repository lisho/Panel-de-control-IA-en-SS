export interface CourseBlock {
  id: string;
  title: string;
  description: string;
  contents: string[];
}

export interface AIModel {
  name: string;
  type: string;
  provider: string;
  useCase: string;
  logoUrl?: string;
}

export interface AITool {
  name: string;
  category: string;
  description: string;
  socialServicesUse: string;
  supportedModels: string;
  link: string;
  logoUrl?: string;
}
