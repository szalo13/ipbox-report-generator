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
        <ReportTemplate
          fileName={`07.2019 - Skylarks`}
          periodDate={"02.2019"}
          projectName={"Create customer client page"}
          customerRepresentative="Przemek Skowronek"
          customerName="Skylarks"
          contractorName="Kamil Szalek - Develoop"
          contractorRepresentative="Kamil Szalek"
          currency={"PLN"}
          invoiceTotalPln={800}
          projects={[
            {
              name: "Software Development (Wytwarzanie oprogramowania)",
              hours: 15,
              sum: 750,
            },
            {
              name: "Meetings (Spotkania)",
              hours: 1,
              sum: 50,
            },
          ]}
          exchangeRate={1}
        />
        {reportData.map((record) => {
          return (
            <ReportTemplate
              fileName={`${record.date} - ${record.company}`}
              key={record.date + record.name}
              periodDate={record.date}
              projectName={record.name}
              customerRepresentative="Przemek Skowronek"
              customerName="Skylarks"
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
  const reportData = await loadReportDataFromPath("reports/skylarks.csv");

  return {
    props: {
      reportData,
    },
  };
}
