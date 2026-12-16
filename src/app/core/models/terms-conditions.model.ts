export interface ISection {
  _id: string;
  heading: string;
  content: string;
  order: number;
}

export interface ITermsAndConditions {
  _id: string;
  title: string;
  sections: ISection[];
  version: string;
  isActive: boolean;
}
