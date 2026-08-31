export interface CriterionField {
  label: string;
  value: string;
}
export interface CriterionCardProps {
  number: string;
  standard: string;
  fields?: CriterionField[];
}
export declare function CriterionCard(props: CriterionCardProps): JSX.Element;
