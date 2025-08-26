import { Project, ReportRecord } from "./model";
import html2canvas from "html2canvas";

export const serializeNumber = (num: string, fractionDigits = 2) => {
  return Number(num.replace(",", ".")).toFixed(fractionDigits);
};

export const valueExist = (value: string) => {
  return value && value !== "0" && value !== "0.00" && value !== "0,00";
};

export const serializeProjects = (record: ReportRecord): Project[] => {
  const projects: Project[] = [];

  if (valueExist(record.softwareDevelopment)) {
    projects.push({
      name: "Software Development (Wytwarzanie oprogramowania)",
      hours: serializeNumber(record.softwareDevelopmentHours),
      sum: serializeNumber(record.softwareDevelopmentUsd),
    });
  }

  if (valueExist(record.designUsd)) {
    projects.push({
      name: "Design (Projektowanie graficzne)",
      hours: 1,
      sum: serializeNumber(record.designUsd),
    });
  }

  if (valueExist(record.meetingsUsd)) {
    projects.push({
      name: "Meetings (Spotkania)",
      hours: serializeNumber(record.meetingsHours),
      sum: serializeNumber(record.meetingsUsd),
    });
  }

  if (valueExist(record.outsourcingUsd)) {
    projects.push({
      name: "Software Development - Outsourcing (Wytwarzanie oprogramowania - Outsourcing)",
      hours: 1,
      sum: serializeNumber(record.outsourcingUsd),
    });
  }

  if (valueExist(record.othersUsd)) {
    projects.push({
      name: "Others (Inne)",
      hours: 1,
      sum: serializeNumber(record.othersUsd),
    });
  }

  return projects;
};

const capturePage = (element: any) => {
  return new Promise((resolve, reject) => {
    const scale = 2;
    html2canvas(element, {
      scale: scale,
      useCORS: true,
      backgroundColor: "#ffffff",
    }).then((canvas) => {
      const fileName = element.getAttribute("data-filename");
      const imgData = canvas.toDataURL("image/png");

      // // Method 1
      const downloadLink = document.createElement("a");
      downloadLink.href = imgData;
      downloadLink.download = fileName + ".png"; // Specify the download file name

      // Append the anchor to the document, trigger a click, and then remove it
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);

      resolve(true);

      // // Method 2
      // const pdf = new jsPDF({
      //   orientation: "portrait",
      //   unit: "mm",
      //   format: "a4",
      // });
      // const pdfWidth = element.width / scale;
      // const pdfHeight = element.height / scale;

      // pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      // pdf.save(fileName + ".pdf");
    });
  });
};

export const printDocuments = async () => {
  const inputElements = document.getElementsByClassName("report-page");
  const array = Array.from(inputElements);

  for (const element of array) {
    await capturePage(element);
  }
};
