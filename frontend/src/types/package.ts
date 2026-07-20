export interface PackageFeature {
  title: string;
  included: boolean;
  
}

export interface LearningPackage {
  id: number;
  name: string;
  price: number;
  period: string;
  badge?: string;
  description: string;
  buttonText: string;
  color: "gray" | "blue" | "yellow";
  features: PackageFeature[];
  faq: PackageFaq[]
}

export interface PackageFaq {
  question: string;
  answer: string;
}
