export type Job = {

  id: number;
  title: string;
  company: string;
  company_website: string;
  number_of_positions: number;
  city: string;
  schedule: 'part-time' | 'full-time';
  salary: number;
  description: string;
  requirements: string;

}