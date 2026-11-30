export interface ParishContact {
  member_id?: string;
  name: string;
  position: string;
  photourl: string;
  phone: string;
  mail: string;
  family: string;
}

export interface ParishDetails {
  name: string;
  vicar: string;
  leaders: ParishContact[];
  coordinators: ParishContact[];
}
