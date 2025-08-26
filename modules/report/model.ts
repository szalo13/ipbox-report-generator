export interface Project {
  name: string;
  hours: number | string;
  sum: number | string;
}

export interface ReportRecord {
  company: string;
  currency: string;
  date: string;
  designPln: string;
  designUsd: string;
  exchangeValue: string;
  hourlyRate: string;
  invoicePln: string;
  invoiceUsd: string;
  meetingsHours: string;
  meetingsPln: string;
  meetingsUsd: string;
  name: string;
  outsourcingPln: string;
  outsourcingUsd: string;
  softwareDevelopment: string;
  softwareDevelopmentHours: string;
  softwareDevelopmentUsd: string;
  othersPln: string;
  othersUsd: string;
}
