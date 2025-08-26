"use client";

import { memo } from "react";
import styles from "./ReportTemplate.module.css";
import classNames from "classnames";
import { Project } from "../../modules/report/model";

interface IReportTemplatePropTypes {
  fileName: string;
  projectName: string;
  periodDate: string;
  customerName: string;
  customerRepresentative: string;
  contractorName: string;
  contractorRepresentative: string;
  currency: "PLN" | "EUR" | "USD";
  projects: Project[];
  invoiceTotalUsd?: number | string;
  invoiceTotalPln: number | string;
  exchangeRate: number | string;
}

const ReportTemplate = ({
  fileName,
  projectName,
  periodDate,
  customerName,
  customerRepresentative,
  contractorName,
  contractorRepresentative,
  currency,
  projects,
  invoiceTotalUsd,
  invoiceTotalPln,
  exchangeRate,
}: IReportTemplatePropTypes) => {
  return (
    <div className={styles["pageOutterWrapper"]}>
      <div
        className={classNames([styles.pageA4, "report-page"])}
        data-filename={fileName}
      >
        <div className="w-full py-20 px-10">
          <div className="text-center text-lg mb-20">
            <h2 className="font-black text-xl">
              Report on the provision <br />
              of services for the period of:
            </h2>
            <span className={styles.translation}>Raport pracy za okres:</span>
          </div>
          <div className="text-center text-xl font-bold mb-20">
            <h1>
              {periodDate}
              {!!projectName && (
                <span>
                  <br />
                  {`"${projectName}"`}
                </span>
              )}
            </h1>
          </div>

          <div className="w-full flex justify-center mb-20">
            <div className="grid grid-cols-2 w-full max-w-3xl">
              <div>
                <h3 className={styles.positionName}>The contractor</h3>
                <span className={styles.translation}>Kontraktor</span>
                <h4 className={styles.sideName}>{contractorName}</h4>
              </div>
              <div>
                <h3 className={styles.positionName}>Customer</h3>
                <span className={styles.translation}>Klient</span>
                <h4 className={styles.sideName}>{customerName}</h4>
              </div>
            </div>
          </div>

          <div className="w-full flex justify-center mb-20">
            <table className="table-auto max-w-4xl w-full text-center">
              <thead>
                <tr>
                  <th>
                    <div className={styles.headRowCell}>
                      <div>No.</div>
                      <div className={styles.translation}>Lp.</div>
                    </div>
                  </th>

                  <th>
                    <div className={styles.headRowCell}>
                      <div>Description</div>
                      <div className={styles.translation}>Opis</div>
                    </div>
                  </th>

                  <th>
                    <div className={styles.headRowCell}>
                      <div>Units [hours]</div>
                      <div className={styles.translation}>
                        Jednostki [godziny]
                      </div>
                    </div>
                  </th>

                  <th>
                    <div className={styles.headRowCell}>
                      <div>SUM [{currency}]</div>
                      <div className={styles.translation}>
                        Suma [{currency}]
                      </div>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project, index) => (
                  <tr key={index}>
                    <td>
                      <b>{index + 1}</b>
                    </td>
                    <td>
                      <div className="flex justify-start flex-row">
                        <div className="max-w-sm text-left">{project.name}</div>
                      </div>
                    </td>
                    <td>{project.hours}</td>
                    <td>{project.sum}</td>
                  </tr>
                ))}
                <tr>
                  <td></td>
                  <td></td>
                  <td>
                    <div className="mt-8">
                      <div>Total:</div>
                      <div className={styles.translation}>Suma:</div>
                    </div>
                  </td>
                  <td>
                    <div className="flex justify-center flex-col mt-8">
                      {currency !== "PLN" && (
                        <div>
                          <b>
                            {invoiceTotalUsd} {currency}
                          </b>
                        </div>
                      )}
                      <div>{invoiceTotalPln} PLN</div>
                    </div>
                  </td>
                </tr>
                {currency !== "PLN" && exchangeRate && (
                  <tr>
                    <td></td>
                    <td></td>
                    <td>
                      <div className="mt-8">
                        <div>Exchange rate:</div>
                        <div className={styles.translation}>Kurs wymiany:</div>
                      </div>
                    </td>
                    <td>
                      <div className="flex justify-center flex-col mt-8">
                        <div>{exchangeRate}</div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="w-full flex justify-center mb-20">
            <div className="grid grid-cols-2 w-full max-w-3xl">
              <div>
                <h3 className={styles.positionName}>Contractor:</h3>
                <span className={styles.translation}>Kontraktor:</span>
                <h4 className={styles.sideName}>{contractorRepresentative}</h4>
              </div>
              <div>
                <h3 className={styles.positionName}>
                  Customer representative:
                </h3>
                <span className={styles.translation}>
                  Przedstawiciel klienta:
                </span>
                <h4 className={styles.sideName}>{customerRepresentative}</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(ReportTemplate);
