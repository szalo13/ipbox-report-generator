import ReportTemplate from "../components/ReportTemplate/ReportTemplate";

export default function Home() {
  return (
    <main className="">
      <ReportTemplate
        periodDate="2021-01-01 - 2021-12-31"
        projectName="Project Name"
        contractorRepresentative="Contractor Representative"
        contractorName="Contractor Name"
        customerName="Customer Name"
        customerRepresentative="Customer Representative"
        currency="USD"
        projects={[]}
      />
    </main>
  );
}
