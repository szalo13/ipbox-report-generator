import fs from "fs";
import path from "path";
import Papa from "papaparse";
import { ReportRecord } from "./model";

const loadFile = (relativePath: string) => {
  const filePath = path.join(process.cwd(), "public", relativePath);
  const fileContents = fs.readFileSync(filePath, "utf8");
  return fileContents;
};

export const loadReportDataFromPath = (
  relativePath: string
): Promise<ReportRecord[]> => {
  const content = loadFile(relativePath);

  return new Promise((resolve, reject) => {
    Papa.parse(content, {
      header: true,
      complete: (result: any) => {
        resolve(result.data as ReportRecord[]);
      },
    });
  });
};
