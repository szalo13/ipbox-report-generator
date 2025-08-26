import { memo } from "react";
import { serializeNumber, serializeProjects } from "../../modules/report/utils";
import ReportTemplate from "../../components/ReportTemplate/ReportTemplate";
import RootPageLayout from "../../layouts/RootPageLayout";
import { printDocuments } from "../../modules/report/utils";
import { loadReportDataFromPath } from "../../modules/report/serverUtils";
import { ReportRecord } from "../../modules/report/model";

interface IPageProps {
  reportData: ReportRecord[];
}

const Page = ({ reportData }: IPageProps) => {
  return (
    <RootPageLayout>
      <div className="">
        <button onClick={printDocuments}>Download All</button>
        {reportData.map((record) => {
          return (
            <ReportTemplate
              fileName={`${record.date} - ${record.company}`}
              key={record.date + record.name}
              periodDate={record.date}
              projectName={record.name}
              customerRepresentative="Paweł Kubiak"
              customerName="TrustMate / Krajowy Rejestr Opinii"
              contractorName="Kamil Szalek - Develoop"
              contractorRepresentative="Kamil Szalek"
              currency={record.currency.toUpperCase() as "PLN" | "EUR" | "USD"}
              invoiceTotalUsd={serializeNumber(record.invoiceUsd)}
              invoiceTotalPln={serializeNumber(record.invoicePln)}
              projects={serializeProjects(record)}
              exchangeRate={serializeNumber(record.exchangeValue, 4)}
            />
          );
        })}
      </div>
    </RootPageLayout>
  );
};

export default memo(Page);

export async function getServerSideProps() {
  const reportData = await loadReportDataFromPath("reports/trustmate.csv");

  return {
    props: {
      reportData,
    },
  };
}
