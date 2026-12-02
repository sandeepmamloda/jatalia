/* ---------- Investor Documents Data: full updated folder & file structure ---------- */

export const DEFAULT_TAB = "annual";
export const ITEM_META = "Investor Relations · PDF";
export const ITEM_STATUS = "Published";
export const FILE_TYPE = "PDF";
export const EMPTY_TEXT = "Documents for this section will be published here.";

const BASE_PATH = "/files/investor-relations";

function pdfHref(folderPath, fileName) {
  return encodeURI(
    folderPath ? `${BASE_PATH}/${folderPath}/${fileName}` : `${BASE_PATH}/${fileName}`
  );
}

export const tabs = [
  { id: "annual", label: "Annual reports & returns" },
  { id: "financial", label: "Financial results" },
  { id: "filings", label: "Exchange & disclosures" },
  { id: "cirp", label: "CIRP" },
  { id: "resources", label: "Investor resources" },
];

export const panels = {
  annual: {
    title: "Annual reports & returns",
    subtitle:
      "Annual reports, annual returns, and secretarial compliance reports.",
    notice:
      "Click a folder to browse its documents or click any PDF to open it.",
    folders: [
      {
        id: "annual-report",
        slug: "annual-report",
        title: "ANNUAL REPORT",
        subtitle: "Annual reports published for shareholders.",
        files: [
          {
            id: "ar-33",
            title: "33rd ANNUAL REPORT.pdf",
            meta: "Annual Report · PDF",
            status: "Published",
            href: pdfHref("ANNUAL REPORT", "33rd ANNUAL REPORT.pdf"),
          },
          {
            id: "ar-34",
            title: "34th ANNUAL REPORT.pdf",
            meta: "Annual Report · PDF",
            status: "Published",
            href: pdfHref("ANNUAL REPORT", "34th ANNUAL REPORT.pdf"),
          },
          {
            id: "ar-35",
            title: "35th ANNUAL REPORT.pdf",
            meta: "Annual Report · PDF",
            status: "Published",
            href: pdfHref("ANNUAL REPORT", "35th ANNUAL REPORT.pdf"),
          },
          {
            id: "ar-36",
            title: "36th ANNUAL REPORT.pdf",
            meta: "Annual Report · PDF",
            status: "Published",
            href: pdfHref("ANNUAL REPORT", "36th ANNUAL REPORT.pdf"),
          },
          {
            id: "ar-37",
            title: "37th ANNUAL REPORT.pdf",
            meta: "Annual Report · PDF",
            status: "Published",
            href: pdfHref("ANNUAL REPORT", "37th ANNUAL REPORT.pdf"),
          },
        ],
        folders: [],
      },
      {
        id: "annual-return",
        slug: "annual-return",
        title: "ANNUAL RETURN",
        subtitle: "Financial year-wise annual return filings.",
        files: [
          {
            id: "aret-17-18",
            title: "ANNUAL RETURN FY 2017-18.pdf",
            meta: "FY 2017-18 · PDF",
            status: "Published",
            href: pdfHref("ANNUAL RETURN", "ANNUAL RETURN FY 2017-18.pdf"),
          },
          {
            id: "aret-18-19",
            title: "ANNUAL RETURN FY 2018-19.pdf",
            meta: "FY 2018-19 · PDF",
            status: "Published",
            href: pdfHref("ANNUAL RETURN", "ANNUAL RETURN FY 2018-19.pdf"),
          },
          {
            id: "aret-19-20",
            title: "ANNUAL RETURN FY 2019-20.pdf",
            meta: "FY 2019-20 · PDF",
            status: "Published",
            href: pdfHref("ANNUAL RETURN", "ANNUAL RETURN FY 2019-20.pdf"),
          },
          {
            id: "aret-20-21",
            title: "ANNUAL RETURN FY 2020-21.pdf",
            meta: "FY 2020-21 · PDF",
            status: "Published",
            href: pdfHref("ANNUAL RETURN", "ANNUAL RETURN FY 2020-21.pdf"),
          },
          {
            id: "aret-21-22",
            title: "ANNUAL RETURN FY 2021-22.pdf",
            meta: "FY 2021-22 · PDF",
            status: "Published",
            href: pdfHref("ANNUAL RETURN", "ANNUAL RETURN FY 2021-22.pdf"),
          },
          {
            id: "aret-22-23",
            title: "ANNUAL RETURN FY 2022-23.pdf",
            meta: "FY 2022-23 · PDF",
            status: "Published",
            href: pdfHref("ANNUAL RETURN", "ANNUAL RETURN FY 2022-23.pdf"),
          },
        ],
        folders: [],
      },
      {
        id: "annual-secretarial-compliance-report",
        slug: "annual-secretarial-compliance-report",
        title: "ANNUAL SECRETARIAL COMPALINCE REPORT",
        subtitle: "Annual secretarial compliance reports under Regulation 24A.",
        files: [
          {
            id: "ascr-20-21",
            title:
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2020-21.pdf",
            meta: "FY 2020-21 · PDF",
            status: "Published",
            href: pdfHref(
              "ANNUAL SECRETARIAL COMPALINCE REPORT",
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2020-21.pdf"
            ),
          },
          {
            id: "ascr-21-22",
            title:
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2021-22.pdf",
            meta: "FY 2021-22 · PDF",
            status: "Published",
            href: pdfHref(
              "ANNUAL SECRETARIAL COMPALINCE REPORT",
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2021-22.pdf"
            ),
          },
          {
            id: "ascr-22-23",
            title:
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2022-23.pdf",
            meta: "FY 2022-23 · PDF",
            status: "Published",
            href: pdfHref(
              "ANNUAL SECRETARIAL COMPALINCE REPORT",
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2022-23.pdf"
            ),
          },
          {
            id: "ascr-23-24",
            title:
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2023-24.pdf",
            meta: "FY 2023-24 · PDF",
            status: "Published",
            href: pdfHref(
              "ANNUAL SECRETARIAL COMPALINCE REPORT",
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2023-24.pdf"
            ),
          },
          {
            id: "ascr-24-25",
            title:
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2024-25.pdf",
            meta: "FY 2024-25 · PDF",
            status: "Published",
            href: pdfHref(
              "ANNUAL SECRETARIAL COMPALINCE REPORT",
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2024-25.pdf"
            ),
          },
          {
            id: "ascr-25-26",
            title:
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2025-26.pdf",
            meta: "FY 2025-26 · PDF",
            status: "Published",
            href: pdfHref(
              "ANNUAL SECRETARIAL COMPALINCE REPORT",
              "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2025-26.pdf"
            ),
          },
        ],
        folders: [],
      },
    ],
  },

  financial: {
    title: "Financial results",
    subtitle:
      "Audited and unaudited financial results organised by financial year.",
    notice:
      "Select any Financial Year folder to browse its period-wise PDFs.",
    folders: [
      {
        id: "financial-results-root",
        slug: "financial-results",
        title: "FINANCIAL RESULTS",
        subtitle: "Financial results across FY 2021-22 to FY 2026-27.",
        files: [],
        folders: [
          {
            id: "fy-2021-22",
            slug: "fy-2021-22",
            title: "FY 2021-22",
            files: [
              {
                id: "fr-2122-1",
                title: "AUDITED FINANCIAL RESULTS – MARCH 31, 2022.pdf",
                meta: "FY 2021-22 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2021-22",
                  "AUDITED FINANCIAL RESULTS – MARCH 31, 2022.pdf"
                ),
              },
              {
                id: "fr-2122-2",
                title: "UNAUDITED FINANCIAL RESULTS – DECEMBER 31, 2021.pdf",
                meta: "FY 2021-22 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2021-22",
                  "UNAUDITED FINANCIAL RESULTS – DECEMBER 31, 2021.pdf"
                ),
              },
              {
                id: "fr-2122-3",
                title: "UNAUDITED FINANCIAL RESULTS – JUNE 30, 2021.pdf",
                meta: "FY 2021-22 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2021-22",
                  "UNAUDITED FINANCIAL RESULTS – JUNE 30, 2021.pdf"
                ),
              },
              {
                id: "fr-2122-4",
                title: "UNAUDITED FINANCIAL RESULTS – SEPTEMBER 30, 2021.pdf",
                meta: "FY 2021-22 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2021-22",
                  "UNAUDITED FINANCIAL RESULTS – SEPTEMBER 30, 2021.pdf"
                ),
              },
            ],
            folders: [],
          },
          {
            id: "fy-2022-23",
            slug: "fy-2022-23",
            title: "FY 2022-23",
            files: [
              {
                id: "fr-2223-1",
                title: "AUDITED FINANCIAL RESULTS- MARCH 31,2023.pdf",
                meta: "FY 2022-23 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2022-23",
                  "AUDITED FINANCIAL RESULTS- MARCH 31,2023.pdf"
                ),
              },
              {
                id: "fr-2223-2",
                title:
                  "RE-SUBMISSION OF BM OUTCOME FOR THE BM (14.02.2023) 04.01.2024.pdf",
                meta: "FY 2022-23 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2022-23",
                  "RE-SUBMISSION OF BM OUTCOME FOR THE BM (14.02.2023) 04.01.2024.pdf"
                ),
              },
              {
                id: "fr-2223-3",
                title: "UNAUDITED FINANCIAL RESULTS - DECEMBER 31, 2022.pdf",
                meta: "FY 2022-23 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2022-23",
                  "UNAUDITED FINANCIAL RESULTS - DECEMBER 31, 2022.pdf"
                ),
              },
              {
                id: "fr-2223-4",
                title: "UNAUDITED FINANCIAL RESULTS - JUNE 30, 2022.pdf",
                meta: "FY 2022-23 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2022-23",
                  "UNAUDITED FINANCIAL RESULTS - JUNE 30, 2022.pdf"
                ),
              },
              {
                id: "fr-2223-5",
                title: "UNAUDITED FINANCIAL RESULTS - SEPTEMBER 30, 2022.pdf",
                meta: "FY 2022-23 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2022-23",
                  "UNAUDITED FINANCIAL RESULTS - SEPTEMBER 30, 2022.pdf"
                ),
              },
            ],
            folders: [],
          },
          {
            id: "fy-2023-24",
            slug: "fy-2023-24",
            title: "FY 2023-24",
            files: [
              {
                id: "fr-2324-1",
                title:
                  "AUDITED FINANCIAL RESULTS UNDER CIRP- MARCH 31, 2024.pdf",
                meta: "FY 2023-24 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2023-24",
                  "AUDITED FINANCIAL RESULTS UNDER CIRP- MARCH 31, 2024.pdf"
                ),
              },
              {
                id: "fr-2324-2",
                title: "UNAUDITED FINANCIAL RESULTS- DECEMBER 31,2023.pdf",
                meta: "FY 2023-24 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2023-24",
                  "UNAUDITED FINANCIAL RESULTS- DECEMBER 31,2023.pdf"
                ),
              },
              {
                id: "fr-2324-3",
                title: "UNAUDITED FINANCIAL RESULTS- JUNE 30, 2023.pdf",
                meta: "FY 2023-24 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2023-24",
                  "UNAUDITED FINANCIAL RESULTS- JUNE 30, 2023.pdf"
                ),
              },
              {
                id: "fr-2324-4",
                title: "UNAUDITED FINANCIAL RESULTS- SEPTEMBER 30, 2023.pdf",
                meta: "FY 2023-24 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2023-24",
                  "UNAUDITED FINANCIAL RESULTS- SEPTEMBER 30, 2023.pdf"
                ),
              },
            ],
            folders: [],
          },
          {
            id: "fy-2024-25",
            slug: "fy-2024-25",
            title: "FY 2024-25",
            files: [
              {
                id: "fr-2425-1",
                title:
                  "AUDITED FINANCIAL RESULT UNDER CIRP- MARCH 31 ,2025.pdf",
                meta: "FY 2024-25 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2024-25",
                  "AUDITED FINANCIAL RESULT UNDER CIRP- MARCH 31 ,2025.pdf"
                ),
              },
              {
                id: "fr-2425-2",
                title:
                  "UNAUDITED FINANCIAL RESULTUNDER CIRP- DECEMBER 31, 2024.pdf",
                meta: "FY 2024-25 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2024-25",
                  "UNAUDITED FINANCIAL RESULTUNDER CIRP- DECEMBER 31, 2024.pdf"
                ),
              },
              {
                id: "fr-2425-3",
                title:
                  "UNAUDITED FINANCIAL RESULTUNDER CIRP- JUNE 30,2024.pdf",
                meta: "FY 2024-25 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2024-25",
                  "UNAUDITED FINANCIAL RESULTUNDER CIRP- JUNE 30,2024.pdf"
                ),
              },
              {
                id: "fr-2425-4",
                title:
                  "UNAUDITED FINANCIAL RESUTLS UNDER CIRP- SEPTEMBER 30, 2024.pdf",
                meta: "FY 2024-25 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2024-25",
                  "UNAUDITED FINANCIAL RESUTLS UNDER CIRP- SEPTEMBER 30, 2024.pdf"
                ),
              },
            ],
            folders: [],
          },
          {
            id: "fy-2025-26",
            slug: "fy-2025-26",
            title: "FY 2025-26",
            files: [
              {
                id: "fr-2526-1",
                title:
                  "AUDITED FINANCIAL RESULT UNDER CIRP- MARCH 31,2026.pdf",
                meta: "FY 2025-26 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2025-26",
                  "AUDITED FINANCIAL RESULT UNDER CIRP- MARCH 31,2026.pdf"
                ),
              },
              {
                id: "fr-2526-2",
                title:
                  "UNAUDITED FINANCIAL RESULTS UNDER CIRP- JUNE 30, 2025.pdf",
                meta: "FY 2025-26 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2025-26",
                  "UNAUDITED FINANCIAL RESULTS UNDER CIRP- JUNE 30, 2025.pdf"
                ),
              },
              {
                id: "fr-2526-3",
                title:
                  "UNAUDITED FINANCIAL RESULTS UNDER CIRP- SEPTEMBER 30, 2025.pdf",
                meta: "FY 2025-26 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2025-26",
                  "UNAUDITED FINANCIAL RESULTS UNDER CIRP- SEPTEMBER 30, 2025.pdf"
                ),
              },
              {
                id: "fr-2526-4",
                title:
                  "UNAUDITED FINANCIAL RESULTS UNDER CIRP-.DECEMBER 31,2025.pdf",
                meta: "FY 2025-26 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2025-26",
                  "UNAUDITED FINANCIAL RESULTS UNDER CIRP-.DECEMBER 31,2025.pdf"
                ),
              },
            ],
            folders: [],
          },
          {
            id: "fy-2026-27",
            slug: "fy-2026-27",
            title: "FY 2026-27",
            files: [
              {
                id: "fr-2627-1",
                title:
                  "UNAUDITED FINANCIAL RESULTS UNDER CIRP-JUNE 30,2026.pdf",
                meta: "FY 2026-27 · PDF",
                status: "Published",
                href: pdfHref(
                  "FINANCIAL RESULTS/FY 2026-27",
                  "UNAUDITED FINANCIAL RESULTS UNDER CIRP-JUNE 30,2026.pdf"
                ),
              },
            ],
            folders: [],
          },
        ],
      },
    ],
  },

  filings: {
    title: "Exchange & disclosures",
    subtitle:
      "Stock exchange information, shareholding patterns, newspaper publications, and board meeting notices.",
    notice:
      "Open nested folders (such as STOCK EXCHANGE INFOMATION -> FY 2026-27 -> JULY TO SEPTEMBER 2026) to view quarter-wise PDFs.",
    folders: [
      {
        id: "stock-exchange-information",
        slug: "stock-exchange-information",
        title: "STOCK EXCHANGE INFOMATION",
        subtitle: "Stock exchange intimations, compliances, and disclosures.",
        files: [],
        folders: [
          {
            id: "sei-fy-2021-22",
            slug: "fy-2021-22",
            title: "FY 2021-22",
            files: [],
            folders: [
              {
                id: "apr-jun-2021",
                slug: "april-to-june-2021",
                title: "APRIL TO JUNE 2021",
                files: [
                  {
                    id: "aj21-1",
                    title:
                      "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A 30.06.2021.pdf",
                    meta: "Apr - Jun 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/APRIL TO JUNE 2021",
                      "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A 30.06.2021.pdf"
                    ),
                  },
                  {
                    id: "aj21-2",
                    title: "APPROVAL OF AUDITED FIANNCIAL RESULTS 30.06.21.pdf",
                    meta: "Apr - Jun 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/APRIL TO JUNE 2021",
                      "APPROVAL OF AUDITED FIANNCIAL RESULTS 30.06.21.pdf"
                    ),
                  },
                  {
                    id: "aj21-3",
                    title: "BOARD MEETING INTIMATION 24.06.2021.pdf",
                    meta: "Apr - Jun 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/APRIL TO JUNE 2021",
                      "BOARD MEETING INTIMATION 24.06.2021.pdf"
                    ),
                  },
                  {
                    id: "aj21-4",
                    title:
                      "CERTIFICATE FROM PCS UNDER REG 40(9) AND 40(10) LODR 30.04.2021.pdf",
                    meta: "Apr - Jun 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/APRIL TO JUNE 2021",
                      "CERTIFICATE FROM PCS UNDER REG 40(9) AND 40(10) LODR 30.04.2021.pdf"
                    ),
                  },
                  {
                    id: "aj21-5",
                    title:
                      "COMPALINCE CERTIFICATE UNDER 7(3) LODR 30.04.2021.pdf",
                    meta: "Apr - Jun 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/APRIL TO JUNE 2021",
                      "COMPALINCE CERTIFICATE UNDER 7(3) LODR 30.04.2021.pdf"
                    ),
                  },
                  {
                    id: "aj21-6",
                    title:
                      "COMPLIANCE CERTIFICATE UNDER 74(5) 30.04.2021.pdf",
                    meta: "Apr - Jun 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/APRIL TO JUNE 2021",
                      "COMPLIANCE CERTIFICATE UNDER 74(5) 30.04.2021.pdf"
                    ),
                  },
                  {
                    id: "aj21-7",
                    title:
                      "COMPLIANCE UNDER REGULATION 31(4) OF SEBI 07.04.2021.pdf",
                    meta: "Apr - Jun 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/APRIL TO JUNE 2021",
                      "COMPLIANCE UNDER REGULATION 31(4) OF SEBI 07.04.2021.pdf"
                    ),
                  },
                  {
                    id: "aj21-8",
                    title:
                      "FINANCIAL RESULTS FOR THE QUARTER AND PERIOD ENDED 31.03.2021 30.06.2021.pdf",
                    meta: "Apr - Jun 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/APRIL TO JUNE 2021",
                      "FINANCIAL RESULTS FOR THE QUARTER AND PERIOD ENDED 31.03.2021 30.06.2021.pdf"
                    ),
                  },
                  {
                    id: "aj21-9",
                    title: "REG 30 CHANGE IN MANAGMENT 23.06.2021.pdf",
                    meta: "Apr - Jun 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/APRIL TO JUNE 2021",
                      "REG 30 CHANGE IN MANAGMENT 23.06.2021.pdf"
                    ),
                  },
                  {
                    id: "aj21-10",
                    title: "RESULTS 30.06.2021.pdf",
                    meta: "Apr - Jun 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/APRIL TO JUNE 2021",
                      "RESULTS 30.06.2021.pdf"
                    ),
                  },
                  {
                    id: "aj21-11",
                    title: "TRADING WINDOW CLOSURE 01.04.2021.pdf",
                    meta: "Apr - Jun 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/APRIL TO JUNE 2021",
                      "TRADING WINDOW CLOSURE 01.04.2021.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jul-sep-2021",
                slug: "july-to-september-2021",
                title: "JULY TO SEPTEMBER 2021",
                files: [
                  {
                    id: "js21-1",
                    title: "AGM 08.09.2021.pdf",
                    meta: "Jul - Sep 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JULY TO SEPTEMBER 2021",
                      "AGM 08.09.2021.pdf"
                    ),
                  },
                  {
                    id: "js21-2",
                    title: "ANNUAL REPORT 08.09.2021.pdf",
                    meta: "Jul - Sep 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JULY TO SEPTEMBER 2021",
                      "ANNUAL REPORT 08.09.2021.pdf"
                    ),
                  },
                  {
                    id: "js21-3",
                    title: "APPOINTMENT OF CHAIRMAN  08.09.2021.pdf",
                    meta: "Jul - Sep 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JULY TO SEPTEMBER 2021",
                      "APPOINTMENT OF CHAIRMAN  08.09.2021.pdf"
                    ),
                  },
                  {
                    id: "js21-4",
                    title: "BOARD MEETING INTIMATION 07.08.2026.pdf",
                    meta: "Jul - Sep 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JULY TO SEPTEMBER 2021",
                      "BOARD MEETING INTIMATION 07.08.2026.pdf"
                    ),
                  },
                  {
                    id: "js21-5",
                    title: "CLOSURE OF TRADING WINDOW 07.07.2021.pdf",
                    meta: "Jul - Sep 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JULY TO SEPTEMBER 2021",
                      "CLOSURE OF TRADING WINDOW 07.07.2021.pdf"
                    ),
                  },
                  {
                    id: "js21-6",
                    title:
                      "COMPALINCE CERTIFICATE UNDER 74(5) 30.07.2021.pdf",
                    meta: "Jul - Sep 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JULY TO SEPTEMBER 2021",
                      "COMPALINCE CERTIFICATE UNDER 74(5) 30.07.2021.pdf"
                    ),
                  },
                  {
                    id: "js21-7",
                    title: "DISCLOSURE OF RPT 21.07.2021.pdf",
                    meta: "Jul - Sep 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JULY TO SEPTEMBER 2021",
                      "DISCLOSURE OF RPT 21.07.2021.pdf"
                    ),
                  },
                  {
                    id: "js21-8",
                    title: "INTIMATION OF BOOK CLOSURE 08.09.2021.pdf",
                    meta: "Jul - Sep 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JULY TO SEPTEMBER 2021",
                      "INTIMATION OF BOOK CLOSURE 08.09.2021.pdf"
                    ),
                  },
                  {
                    id: "js21-9",
                    title:
                      "NEWSPAPER PUBLICATION OF UNAUDITED FINANCIAL RESULTS FOR THE QUARTER AND PERIOD ENDED 30TH JUNE 2021.pdf",
                    meta: "Jul - Sep 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JULY TO SEPTEMBER 2021",
                      "NEWSPAPER PUBLICATION OF UNAUDITED FINANCIAL RESULTS FOR THE QUARTER AND PERIOD ENDED 30TH JUNE 2021.pdf"
                    ),
                  },
                  {
                    id: "js21-10",
                    title: "OUTCOME OF THE BOARD MEETING 13.08.2021.pdf",
                    meta: "Jul - Sep 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JULY TO SEPTEMBER 2021",
                      "OUTCOME OF THE BOARD MEETING 13.08.2021.pdf"
                    ),
                  },
                  {
                    id: "js21-11",
                    title:
                      "UNAUDITED FINANCIAL RESULTS FOR THE QUARTER AND PERIOD ENDED 30TH JUNE 2021 13.08.2021.pdf",
                    meta: "Jul - Sep 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JULY TO SEPTEMBER 2021",
                      "UNAUDITED FINANCIAL RESULTS FOR THE QUARTER AND PERIOD ENDED 30TH JUNE 2021 13.08.2021.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "oct-dec-2021",
                slug: "october-to-december-2021",
                title: "OCTOBER TO DECEMBER 2021",
                files: [
                  {
                    id: "od21-1",
                    title: "BOARD MEETING INTIMATION 06.11.2021.pdf",
                    meta: "Oct - Dec 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/OCTOBER TO DECEMBER 2021",
                      "BOARD MEETING INTIMATION 06.11.2021.pdf"
                    ),
                  },
                  {
                    id: "od21-2",
                    title: "CLOSURE OF TRADING WINDOW 01.10.2021.pdf",
                    meta: "Oct - Dec 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/OCTOBER TO DECEMBER 2021",
                      "CLOSURE OF TRADING WINDOW 01.10.2021.pdf"
                    ),
                  },
                  {
                    id: "od21-3",
                    title:
                      "COMPLIANCE CERTIFICATE UNDER 74(5) 25.10.2021.pdf",
                    meta: "Oct - Dec 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/OCTOBER TO DECEMBER 2021",
                      "COMPLIANCE CERTIFICATE UNDER 74(5) 25.10.2021.pdf"
                    ),
                  },
                  {
                    id: "od21-4",
                    title:
                      "NEWSPAPER PUBLICATION OF UNAUDITED RESULTS FOR THE QUARTER AND PERIOD ENDED ON 30.09.2021.pdf",
                    meta: "Oct - Dec 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/OCTOBER TO DECEMBER 2021",
                      "NEWSPAPER PUBLICATION OF UNAUDITED RESULTS FOR THE QUARTER AND PERIOD ENDED ON 30.09.2021.pdf"
                    ),
                  },
                  {
                    id: "od21-5",
                    title: "OUTCOME OF THE AGM 01.10.2021.pdf",
                    meta: "Oct - Dec 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/OCTOBER TO DECEMBER 2021",
                      "OUTCOME OF THE AGM 01.10.2021.pdf"
                    ),
                  },
                  {
                    id: "od21-6",
                    title: "REVISED SCRUTINOZER_S REPORT 07.10.2021.pdf",
                    meta: "Oct - Dec 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/OCTOBER TO DECEMBER 2021",
                      "REVISED SCRUTINOZER_S REPORT 07.10.2021.pdf"
                    ),
                  },
                  {
                    id: "od21-7",
                    title: "SCRUTINOZER_S REPORT 01.10.2021.pdf",
                    meta: "Oct - Dec 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/OCTOBER TO DECEMBER 2021",
                      "SCRUTINOZER_S REPORT 01.10.2021.pdf"
                    ),
                  },
                  {
                    id: "od21-8",
                    title:
                      "UNAUDITED FINANCIAL RESULTS FOR THE QUARTER AND PERIOD ENDED 30TH SEPTMBER 2021.pdf",
                    meta: "Oct - Dec 2021 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/OCTOBER TO DECEMBER 2021",
                      "UNAUDITED FINANCIAL RESULTS FOR THE QUARTER AND PERIOD ENDED 30TH SEPTMBER 2021.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jan-mar-2022",
                slug: "january-to-march-2022",
                title: "JANUARY TO MARCH 2022",
                files: [
                  {
                    id: "jm22-1",
                    title: "BOARD MEETING INTIMATION.pdf",
                    meta: "Jan - Mar 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JANUARY TO MARCH 2022",
                      "BOARD MEETING INTIMATION.pdf"
                    ),
                  },
                  {
                    id: "jm22-2",
                    title: "CLOSURE OF TRADING WINDOW 01.01.2022.pdf",
                    meta: "Jan - Mar 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JANUARY TO MARCH 2022",
                      "CLOSURE OF TRADING WINDOW 01.01.2022.pdf"
                    ),
                  },
                  {
                    id: "jm22-3",
                    title: "COMPLIANCE CERTIIFCATE UNDER REG 74(5).pdf",
                    meta: "Jan - Mar 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JANUARY TO MARCH 2022",
                      "COMPLIANCE CERTIIFCATE UNDER REG 74(5).pdf"
                    ),
                  },
                  {
                    id: "jm22-4",
                    title:
                      "NEWSPAPER PUBLICATION OF UNAUDITED FINANCIAL RESLUTS FOR THE QUARTER AND PERIOD ENDED ON 31.12.2021.pdf",
                    meta: "Jan - Mar 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JANUARY TO MARCH 2022",
                      "NEWSPAPER PUBLICATION OF UNAUDITED FINANCIAL RESLUTS FOR THE QUARTER AND PERIOD ENDED ON 31.12.2021.pdf"
                    ),
                  },
                  {
                    id: "jm22-5",
                    title: "OUTCOME OF THE BOARD MEETING 08.02.2022.pdf",
                    meta: "Jan - Mar 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2021-22/JANUARY TO MARCH 2022",
                      "OUTCOME OF THE BOARD MEETING 08.02.2022.pdf"
                    ),
                  },
                ],
                folders: [],
              },
            ],
          },
          {
            id: "sei-fy-2022-23",
            slug: "fy-2022-23",
            title: "FY 2022-23",
            files: [],
            folders: [
              {
                id: "apr-jun-2022",
                slug: "april-to-june-2022",
                title: "APRIL TO JUNE 2022",
                files: [
                  {
                    id: "aj22-1",
                    title: "CERTIFICATE UNDER REG 74(5) 30.04.2022.pdf",
                    meta: "Apr - Jun 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/APRIL TO JUNE 2022",
                      "CERTIFICATE UNDER REG 74(5) 30.04.2022.pdf"
                    ),
                  },
                  {
                    id: "aj22-2",
                    title:
                      "CERTIFICATION FROM PCS UNDER REGULATION 40(9) AND 40(10) OF SEBI (LODR) REGULATIONS, 2015 30.04.2022.pdf",
                    meta: "Apr - Jun 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/APRIL TO JUNE 2022",
                      "CERTIFICATION FROM PCS UNDER REGULATION 40(9) AND 40(10) OF SEBI (LODR) REGULATIONS, 2015 30.04.2022.pdf"
                    ),
                  },
                  {
                    id: "aj22-3",
                    title: "CLOSURE OF TRADING WINDOW 01.04.2022.pdf",
                    meta: "Apr - Jun 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/APRIL TO JUNE 2022",
                      "CLOSURE OF TRADING WINDOW 01.04.2022.pdf"
                    ),
                  },
                  {
                    id: "aj22-4",
                    title:
                      "COMPLIANCE CERTIFICATE UNDER REGULATION 7(3) OF SEBI (LODR) REGULATIONS, 2015 30.04.2022.pdf",
                    meta: "Apr - Jun 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/APRIL TO JUNE 2022",
                      "COMPLIANCE CERTIFICATE UNDER REGULATION 7(3) OF SEBI (LODR) REGULATIONS, 2015 30.04.2022.pdf"
                    ),
                  },
                  {
                    id: "aj22-5",
                    title:
                      "COMPLIANCES-REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 06.05.2022.pdf",
                    meta: "Apr - Jun 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/APRIL TO JUNE 2022",
                      "COMPLIANCES-REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 06.05.2022.pdf"
                    ),
                  },
                  {
                    id: "aj22-6",
                    title:
                      "DISCLOSURE REGARDING RELATED PARTY TRANSACTIONS 15.06.2022.pdf",
                    meta: "Apr - Jun 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/APRIL TO JUNE 2022",
                      "DISCLOSURE REGARDING RELATED PARTY TRANSACTIONS 15.06.2022.pdf"
                    ),
                  },
                  {
                    id: "aj22-7",
                    title:
                      "DISCLOSURE TO BE MADE BY AN ENTITY IDENTIFIED AS A LARGE CORPORATE 03.05.2022.pdf",
                    meta: "Apr - Jun 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/APRIL TO JUNE 2022",
                      "DISCLOSURE TO BE MADE BY AN ENTITY IDENTIFIED AS A LARGE CORPORATE 03.05.2022.pdf"
                    ),
                  },
                  {
                    id: "aj22-8",
                    title: "INTIMATION UNDER REG 30  03.06.2022.pdf",
                    meta: "Apr - Jun 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/APRIL TO JUNE 2022",
                      "INTIMATION UNDER REG 30  03.06.2022.pdf"
                    ),
                  },
                  {
                    id: "aj22-9",
                    title: "INTIMATION UNDER REG 30 25.05.2022.pdf",
                    meta: "Apr - Jun 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/APRIL TO JUNE 2022",
                      "INTIMATION UNDER REG 30 25.05.2022.pdf"
                    ),
                  },
                  {
                    id: "aj22-10",
                    title: "NOTICE OF THE BOARD MEETING 19.05.2022.pdf",
                    meta: "Apr - Jun 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/APRIL TO JUNE 2022",
                      "NOTICE OF THE BOARD MEETING 19.05.2022.pdf"
                    ),
                  },
                  {
                    id: "aj22-11",
                    title: "OUTCOME OF THE BOARD MEETING 30.05.2022.pdf",
                    meta: "Apr - Jun 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/APRIL TO JUNE 2022",
                      "OUTCOME OF THE BOARD MEETING 30.05.2022.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jul-sep-2022",
                slug: "july-to-september-2022",
                title: "JULY TO SEPTEMBER 2022",
                files: [
                  {
                    id: "js22-1",
                    title: "ANNUAL REPORT 08.09.2022.pdf",
                    meta: "Jul - Sep 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/JULY TO SEPTEMBER 2022",
                      "ANNUAL REPORT 08.09.2022.pdf"
                    ),
                  },
                  {
                    id: "js22-2",
                    title: "BOOK CLOSURE INTIMATION 08.09.2022.pdf",
                    meta: "Jul - Sep 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/JULY TO SEPTEMBER 2022",
                      "BOOK CLOSURE INTIMATION 08.09.2022.pdf"
                    ),
                  },
                  {
                    id: "js22-3",
                    title: "CERTIFICATE UNDER REG 74(5) 15.07.2022.pdf",
                    meta: "Jul - Sep 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/JULY TO SEPTEMBER 2022",
                      "CERTIFICATE UNDER REG 74(5) 15.07.2022.pdf"
                    ),
                  },
                  {
                    id: "js22-4",
                    title: "NOTICE OF AGM 08.09.2022.pdf",
                    meta: "Jul - Sep 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/JULY TO SEPTEMBER 2022",
                      "NOTICE OF AGM 08.09.2022.pdf"
                    ),
                  },
                  {
                    id: "js22-5",
                    title: "NOTICE OF BOARD MEETING 02.08.2022.pdf",
                    meta: "Jul - Sep 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/JULY TO SEPTEMBER 2022",
                      "NOTICE OF BOARD MEETING 02.08.2022.pdf"
                    ),
                  },
                  {
                    id: "js22-6",
                    title: "OUTCOME OF BOARD MEETING 13.08.2022.pdf",
                    meta: "Jul - Sep 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/JULY TO SEPTEMBER 2022",
                      "OUTCOME OF BOARD MEETING 13.08.2022.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "oct-dec-2022",
                slug: "october-to-december-2022",
                title: "OCTOBER TO DECEMBER 2022",
                files: [
                  {
                    id: "od22-1",
                    title: "CLOSURE OF TRADING WINDOW 10.10.2022.pdf",
                    meta: "Oct - Dec 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/OCTOBER TO DECEMBER 2022",
                      "CLOSURE OF TRADING WINDOW 10.10.2022.pdf"
                    ),
                  },
                  {
                    id: "od22-2",
                    title: "OUTCOME OF THE AGM 01.10.2022.pdf",
                    meta: "Oct - Dec 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/OCTOBER TO DECEMBER 2022",
                      "OUTCOME OF THE AGM 01.10.2022.pdf"
                    ),
                  },
                  {
                    id: "od22-3",
                    title: "SCRUTINIZER'S REPORT 03.10.2022.pdf",
                    meta: "Oct - Dec 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/OCTOBER TO DECEMBER 2022",
                      "SCRUTINIZER'S REPORT 03.10.2022.pdf"
                    ),
                  },
                  {
                    id: "od22-4",
                    title:
                      "UNAUDITED FINANCIAL RESULTS FOR HALF YEAR ENDED 30TH SEPTEMBER, 2022 15.11.2022.pdf",
                    meta: "Oct - Dec 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/OCTOBER TO DECEMBER 2022",
                      "UNAUDITED FINANCIAL RESULTS FOR HALF YEAR ENDED 30TH SEPTEMBER, 2022 15.11.2022.pdf"
                    ),
                  },
                  {
                    id: "od22-5",
                    title: "VOTING RESULTS 03.10.2022.pdf",
                    meta: "Oct - Dec 2022 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/OCTOBER TO DECEMBER 2022",
                      "VOTING RESULTS 03.10.2022.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jan-mar-2023",
                slug: "january-to-march-2023",
                title: "JANUARY TO MARCH 2023",
                files: [
                  {
                    id: "jm23-1",
                    title: "CLOSURE OF TRADING WINDOW 10.01.2023.pdf",
                    meta: "Jan - Mar 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/JANUARY TO MARCH 2023",
                      "CLOSURE OF TRADING WINDOW 10.01.2023.pdf"
                    ),
                  },
                  {
                    id: "jm23-2",
                    title: "CLOSURE OF TRADING WINDOW 31.03.2023.pdf",
                    meta: "Jan - Mar 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/JANUARY TO MARCH 2023",
                      "CLOSURE OF TRADING WINDOW 31.03.2023.pdf"
                    ),
                  },
                  {
                    id: "jm23-3",
                    title: "OUTCOME OF THE BOARD MEETING 14.02.2023.pdf",
                    meta: "Jan - Mar 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2022-23/JANUARY TO MARCH 2023",
                      "OUTCOME OF THE BOARD MEETING 14.02.2023.pdf"
                    ),
                  },
                ],
                folders: [],
              },
            ],
          },
          {
            id: "sei-fy-2023-24",
            slug: "fy-2023-24",
            title: "FY 2023-24",
            files: [],
            folders: [
              {
                id: "apr-jun-2023",
                slug: "aprilt-to-june-2023",
                title: "APRILT TO JUNE 2023",
                files: [
                  {
                    id: "aj23-1",
                    title: "CERTIFICATE UNDER REG 7(3) LODR 26.04.2023.pdf",
                    meta: "Apr - Jun 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/APRILT TO JUNE 2023",
                      "CERTIFICATE UNDER REG 7(3) LODR 26.04.2023.pdf"
                    ),
                  },
                  {
                    id: "aj23-2",
                    title:
                      "CERTIFICATION FROM PCS UNDER REG 40(9) & 40(10) 26.04.2023.pdf",
                    meta: "Apr - Jun 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/APRILT TO JUNE 2023",
                      "CERTIFICATION FROM PCS UNDER REG 40(9) & 40(10) 26.04.2023.pdf"
                    ),
                  },
                  {
                    id: "aj23-3",
                    title:
                      "COMPLIANCE CERTIFICATE UNDER 74(5) 11.04.2023.pdf",
                    meta: "Apr - Jun 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/APRILT TO JUNE 2023",
                      "COMPLIANCE CERTIFICATE UNDER 74(5) 11.04.2023.pdf"
                    ),
                  },
                  {
                    id: "aj23-4",
                    title:
                      "COMPLIANCES-REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 17.05.2023.pdf",
                    meta: "Apr - Jun 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/APRILT TO JUNE 2023",
                      "COMPLIANCES-REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 17.05.2023.pdf"
                    ),
                  },
                  {
                    id: "aj23-5",
                    title: "INTIMATION UNDER REG 30 27.06.2023.pdf",
                    meta: "Apr - Jun 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/APRILT TO JUNE 2023",
                      "INTIMATION UNDER REG 30 27.06.2023.pdf"
                    ),
                  },
                  {
                    id: "aj23-6",
                    title:
                      "LARGE CORPORATE DISCLOSURE FOR FINANCIAL YEAR ENDED 31ST MARCH, 2023 04.05.2023.pdf",
                    meta: "Apr - Jun 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/APRILT TO JUNE 2023",
                      "LARGE CORPORATE DISCLOSURE FOR FINANCIAL YEAR ENDED 31ST MARCH, 2023 04.05.2023.pdf"
                    ),
                  },
                  {
                    id: "aj23-7",
                    title: "NEWSPAPER PUBLICATION 03.06.2023.pdf",
                    meta: "Apr - Jun 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/APRILT TO JUNE 2023",
                      "NEWSPAPER PUBLICATION 03.06.2023.pdf"
                    ),
                  },
                  {
                    id: "aj23-8",
                    title: "NOTICE OF THE BOARD MEETING 17.05.2023.pdf",
                    meta: "Apr - Jun 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/APRILT TO JUNE 2023",
                      "NOTICE OF THE BOARD MEETING 17.05.2023.pdf"
                    ),
                  },
                  {
                    id: "aj23-9",
                    title: "OUTCOME OF THE BOARD MEETING 27.06.2023.pdf",
                    meta: "Apr - Jun 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/APRILT TO JUNE 2023",
                      "OUTCOME OF THE BOARD MEETING 27.06.2023.pdf"
                    ),
                  },
                  {
                    id: "aj23-10",
                    title: "OUTCOME OF THE BOARD MEETING 30.05.2023.pdf",
                    meta: "Apr - Jun 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/APRILT TO JUNE 2023",
                      "OUTCOME OF THE BOARD MEETING 30.05.2023.pdf"
                    ),
                  },
                  {
                    id: "aj23-11",
                    title: "RESULTS 30.05.2023.pdf",
                    meta: "Apr - Jun 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/APRILT TO JUNE 2023",
                      "RESULTS 30.05.2023.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jul-sep-2023",
                slug: "july-to-september-2023",
                title: "JULY TO SEPTEMBER 2023",
                files: [
                  {
                    id: "js23-1",
                    title: "ANNUAL REPORT 08.09.2023.pdf",
                    meta: "Jul - Sep 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JULY TO SEPTEMBER 2023",
                      "ANNUAL REPORT 08.09.2023.pdf"
                    ),
                  },
                  {
                    id: "js23-2",
                    title: "CERTIFICATE UNDER REG 74 (5) 14.07.2023.pdf",
                    meta: "Jul - Sep 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JULY TO SEPTEMBER 2023",
                      "CERTIFICATE UNDER REG 74 (5) 14.07.2023.pdf"
                    ),
                  },
                  {
                    id: "js23-3",
                    title: "CLOSURE OF TRADING WINDOW 01.07.2023.pdf",
                    meta: "Jul - Sep 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JULY TO SEPTEMBER 2023",
                      "CLOSURE OF TRADING WINDOW 01.07.2023.pdf"
                    ),
                  },
                  {
                    id: "js23-4",
                    title:
                      "COMPLIANCE 57 (5) INTIMATION AFTER THE END OF QUARTER 12.07.2023.pdf",
                    meta: "Jul - Sep 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JULY TO SEPTEMBER 2023",
                      "COMPLIANCE 57 (5) INTIMATION AFTER THE END OF QUARTER 12.07.2023.pdf"
                    ),
                  },
                  {
                    id: "js23-5",
                    title: "INTIMATION  UNDER REG 30  20.09.2023.pdf",
                    meta: "Jul - Sep 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JULY TO SEPTEMBER 2023",
                      "INTIMATION  UNDER REG 30  20.09.2023.pdf"
                    ),
                  },
                  {
                    id: "js23-6",
                    title: "INTIMATION FOR BOOK CLOSURE 08.09.2023.pdf",
                    meta: "Jul - Sep 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JULY TO SEPTEMBER 2023",
                      "INTIMATION FOR BOOK CLOSURE 08.09.2023.pdf"
                    ),
                  },
                  {
                    id: "js23-7",
                    title: "NEWSPAPER PUBLICATION 11.09.20223.pdf",
                    meta: "Jul - Sep 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JULY TO SEPTEMBER 2023",
                      "NEWSPAPER PUBLICATION 11.09.20223.pdf"
                    ),
                  },
                  {
                    id: "js23-8",
                    title: "NEWSPAPER PUBLICATION 16.08.2023.pdf",
                    meta: "Jul - Sep 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JULY TO SEPTEMBER 2023",
                      "NEWSPAPER PUBLICATION 16.08.2023.pdf"
                    ),
                  },
                  {
                    id: "js23-9",
                    title: "NOTICE OF AGM 08.09.2023.pdf",
                    meta: "Jul - Sep 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JULY TO SEPTEMBER 2023",
                      "NOTICE OF AGM 08.09.2023.pdf"
                    ),
                  },
                  {
                    id: "js23-10",
                    title: "NOTICE OF BOARD MEETING 07.08.2023.pdf",
                    meta: "Jul - Sep 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JULY TO SEPTEMBER 2023",
                      "NOTICE OF BOARD MEETING 07.08.2023.pdf"
                    ),
                  },
                  {
                    id: "js23-11",
                    title: "OUTCOME OF THE BOARD MEETING 14.08.2023.pdf",
                    meta: "Jul - Sep 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JULY TO SEPTEMBER 2023",
                      "OUTCOME OF THE BOARD MEETING 14.08.2023.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "oct-dec-2023",
                slug: "october-to-december-2023",
                title: "OCTOBER TO DECEMBER 2023",
                files: [
                  {
                    id: "od23-1",
                    title: "CERTIFICATE UNDER REG 13 18.10.2023.pdf",
                    meta: "Oct - Dec 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/OCTOBER TO DECEMBER 2023",
                      "CERTIFICATE UNDER REG 13 18.10.2023.pdf"
                    ),
                  },
                  {
                    id: "od23-2",
                    title: "CERTIFICATE UNDER REG. 74 (5) 12.10.2023.pdf",
                    meta: "Oct - Dec 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/OCTOBER TO DECEMBER 2023",
                      "CERTIFICATE UNDER REG. 74 (5) 12.10.2023.pdf"
                    ),
                  },
                  {
                    id: "od23-3",
                    title: "CLOSURE OF TRADING WINDOW 04.10.2023.pdf",
                    meta: "Oct - Dec 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/OCTOBER TO DECEMBER 2023",
                      "CLOSURE OF TRADING WINDOW 04.10.2023.pdf"
                    ),
                  },
                  {
                    id: "od23-4",
                    title:
                      "DISCLOSURE OF RELATED PARTY TRANSACTIONS 08.11.2023.pdf",
                    meta: "Oct - Dec 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/OCTOBER TO DECEMBER 2023",
                      "DISCLOSURE OF RELATED PARTY TRANSACTIONS 08.11.2023.pdf"
                    ),
                  },
                  {
                    id: "od23-5",
                    title:
                      "INTIMATION FOR RESIGNATION OF INDEPENDENT DIRECTOR 30.10.2023.pdf",
                    meta: "Oct - Dec 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/OCTOBER TO DECEMBER 2023",
                      "INTIMATION FOR RESIGNATION OF INDEPENDENT DIRECTOR 30.10.2023.pdf"
                    ),
                  },
                  {
                    id: "od23-6",
                    title: "NEWSPAPER PUBLICATION 15.11.2023.pdf",
                    meta: "Oct - Dec 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/OCTOBER TO DECEMBER 2023",
                      "NEWSPAPER PUBLICATION 15.11.2023.pdf"
                    ),
                  },
                  {
                    id: "od23-7",
                    title: "NOTICE OF BOARD MEETING 01.11.2023.pdf",
                    meta: "Oct - Dec 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/OCTOBER TO DECEMBER 2023",
                      "NOTICE OF BOARD MEETING 01.11.2023.pdf"
                    ),
                  },
                  {
                    id: "od23-8",
                    title: "OUTCOME OF AGM 01.10.2023.pdf",
                    meta: "Oct - Dec 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/OCTOBER TO DECEMBER 2023",
                      "OUTCOME OF AGM 01.10.2023.pdf"
                    ),
                  },
                  {
                    id: "od23-9",
                    title: "OUTCOME OF BOARD MEETING 08.11.2023.pdf",
                    meta: "Oct - Dec 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/OCTOBER TO DECEMBER 2023",
                      "OUTCOME OF BOARD MEETING 08.11.2023.pdf"
                    ),
                  },
                  {
                    id: "od23-10",
                    title: "RESUBMISSION OF OUTCOME OF AGM 04.10.2023.pdf",
                    meta: "Oct - Dec 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/OCTOBER TO DECEMBER 2023",
                      "RESUBMISSION OF OUTCOME OF AGM 04.10.2023.pdf"
                    ),
                  },
                  {
                    id: "od23-11",
                    title: "SCRUTINIZER'S REPORT 03.10.2023.pdf",
                    meta: "Oct - Dec 2023 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/OCTOBER TO DECEMBER 2023",
                      "SCRUTINIZER'S REPORT 03.10.2023.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jan-mar-2024",
                slug: "january-to-march-2024",
                title: "JANUARY TO MARCH 2024",
                files: [
                  {
                    id: "jm24-1",
                    title: "CERTIFICATE UNDER REG. 74 (5) 13.01.2024.pdf",
                    meta: "Jan - Mar 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JANUARY TO MARCH 2024",
                      "CERTIFICATE UNDER REG. 74 (5) 13.01.2024.pdf"
                    ),
                  },
                  {
                    id: "jm24-2",
                    title: "CERTIFICATE UNDER REGULATION 13 17.01.2024.pdf",
                    meta: "Jan - Mar 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JANUARY TO MARCH 2024",
                      "CERTIFICATE UNDER REGULATION 13 17.01.2024.pdf"
                    ),
                  },
                  {
                    id: "jm24-3",
                    title: "CLOSURE OF TRADING WINDOW 02.01.2024.pdf",
                    meta: "Jan - Mar 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JANUARY TO MARCH 2024",
                      "CLOSURE OF TRADING WINDOW 02.01.2024.pdf"
                    ),
                  },
                  {
                    id: "jm24-4",
                    title:
                      "INTIMATION UNDER REG 30 CHNAGE IN MANAGEMENT 05.03.2024.pdf",
                    meta: "Jan - Mar 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JANUARY TO MARCH 2024",
                      "INTIMATION UNDER REG 30 CHNAGE IN MANAGEMENT 05.03.2024.pdf"
                    ),
                  },
                  {
                    id: "jm24-5",
                    title: "NOTICE OF BOARD MEETING 02.02.2024.pdf",
                    meta: "Jan - Mar 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JANUARY TO MARCH 2024",
                      "NOTICE OF BOARD MEETING 02.02.2024.pdf"
                    ),
                  },
                  {
                    id: "jm24-6",
                    title: "OUTCOME OF BOARD MEETING 10.02.2024.pdf",
                    meta: "Jan - Mar 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JANUARY TO MARCH 2024",
                      "OUTCOME OF BOARD MEETING 10.02.2024.pdf"
                    ),
                  },
                  {
                    id: "jm24-7",
                    title:
                      "RE-SUBMISSION OF BM OUTCOME FOR THE BM (14.02.2023) 04.01.2024.pdf",
                    meta: "Jan - Mar 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JANUARY TO MARCH 2024",
                      "RE-SUBMISSION OF BM OUTCOME FOR THE BM (14.02.2023) 04.01.2024.pdf"
                    ),
                  },
                  {
                    id: "jm24-8",
                    title: "REVISED CLOSURE OF TRADING WINDOW.pdf",
                    meta: "Jan - Mar 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2023-24/JANUARY TO MARCH 2024",
                      "REVISED CLOSURE OF TRADING WINDOW.pdf"
                    ),
                  },
                ],
                folders: [],
              },
            ],
          },
          {
            id: "sei-fy-2024-25",
            slug: "fy-2024-25",
            title: "FY 2024-25",
            files: [],
            folders: [
              {
                id: "apr-jun-2024",
                slug: "april-to-june-2024",
                title: "APRIL TO JUNE 2024",
                files: [
                  {
                    id: "aj24-1",
                    title: "CERTIFICATE UNDER REG 7(3) 08.06.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "CERTIFICATE UNDER REG 7(3) 08.06.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-2",
                    title:
                      "CERTIFICATE UNDER REG 40(9) AND REG 40 (10)  28.05.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "CERTIFICATE UNDER REG 40(9) AND REG 40 (10)  28.05.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-3",
                    title: "CERTIFICATE UNDER REG 74(5) 04.05.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "CERTIFICATE UNDER REG 74(5) 04.05.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-4",
                    title:
                      "CIRP ADMISSION OF APPLICATION BY TRIBUNAL 17.04.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "CIRP ADMISSION OF APPLICATION BY TRIBUNAL 17.04.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-5",
                    title: "CIRP APPOINTMENT OF IRP 17.04.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "CIRP APPOINTMENT OF IRP 17.04.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-6",
                    title:
                      "CIRP INTIMATION OF MEETING OF COMMITTEE OF CREDITORS 01.05.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "CIRP INTIMATION OF MEETING OF COMMITTEE OF CREDITORS 01.05.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-7",
                    title:
                      "CIRP INTIMATION OF MEETING OF COMMITTEE OF CREDITORS 01.06.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "CIRP INTIMATION OF MEETING OF COMMITTEE OF CREDITORS 01.06.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-8",
                    title: "CIRP LIST OF CREDITORS 30.04.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "CIRP LIST OF CREDITORS 30.04.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-9",
                    title: "CIRP PUBLIC ANNOUNCEMENT 18.04.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "CIRP PUBLIC ANNOUNCEMENT 18.04.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-10",
                    title: "CLOSURE OF TRADING WINDOW 04.05.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "CLOSURE OF TRADING WINDOW 04.05.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-11",
                    title: "FINANCIAL RESULTS UNDER CIRP 01.06.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "FINANCIAL RESULTS UNDER CIRP 01.06.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-12",
                    title:
                      "INITIATION OF CIRP BY FINANCIAL CREDITORS 24.04.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "INITIATION OF CIRP BY FINANCIAL CREDITORS 24.04.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-13",
                    title:
                      "REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 28.05.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 28.05.2024.pdf"
                    ),
                  },
                  {
                    id: "aj24-14",
                    title: "STATEMENT UNDER REG 13 04.05.2024.pdf",
                    meta: "Apr - Jun 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/APRIL TO JUNE 2024",
                      "STATEMENT UNDER REG 13 04.05.2024.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jul-sep-2024",
                slug: "july-to-september-2024",
                title: "JULY TO SEPTEMBER 2024",
                files: [
                  {
                    id: "js24-1",
                    title: "ANNUAL REPORT 07.09.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "ANNUAL REPORT 07.09.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-2",
                    title: "CERTIFICATE UNDER REG 74(5) 16.08.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CERTIFICATE UNDER REG 74(5) 16.08.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-3",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 02.07.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 02.07.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-4",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 05.09.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 05.09.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-5",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 09.07.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 09.07.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-6",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 16.09.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 16.09.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-7",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 26.09.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 26.09.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-8",
                    title: "CIRP LIST OF CREDITORS 02.07.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP LIST OF CREDITORS 02.07.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-9",
                    title: "CIRP LIST OF CREDITORS 09.07.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP LIST OF CREDITORS 09.07.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-10",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 02.07.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 02.07.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-11",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 05.09.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 05.09.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-12",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 22.07.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 22.07.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-13",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 24.09.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 24.09.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-14",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 30.09.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 30.09.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-15",
                    title: "CIRP REPLACEMENT OF IRP 02.07.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP REPLACEMENT OF IRP 02.07.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-16",
                    title: "CIRP UPDATES 02.07.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP UPDATES 02.07.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-17",
                    title: "CIRP UPDATES 05.09.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP UPDATES 05.09.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-18",
                    title: "CIRP UPDATES 22.07.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CIRP UPDATES 22.07.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-19",
                    title:
                      "CORPORATE INSOLVENCY RESOLUTION PROCESS (CIRP)-LIST OF CREDITORS 09.07.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "CORPORATE INSOLVENCY RESOLUTION PROCESS (CIRP)-LIST OF CREDITORS 09.07.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-20",
                    title: "INTIMATION OF BOOK CLOSURE 07.09.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "INTIMATION OF BOOK CLOSURE 07.09.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-21",
                    title: "INTIMATION UNDER REG 30 07.09.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "INTIMATION UNDER REG 30 07.09.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-22",
                    title: "NEWSPAPER PUBLICATION 09.09.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "NEWSPAPER PUBLICATION 09.09.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-23",
                    title: "STATEMENT UNDER REGULATION 13 16.08.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "STATEMENT UNDER REGULATION 13 16.08.2024.pdf"
                    ),
                  },
                  {
                    id: "js24-24",
                    title:
                      "UNAUDITED FINANCIAL RESULT FOR THE QUARTER ENDED JUNE 30,2024 14.08.2024.pdf",
                    meta: "Jul - Sep 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JULY TO SEPTEMBER 2024",
                      "UNAUDITED FINANCIAL RESULT FOR THE QUARTER ENDED JUNE 30,2024 14.08.2024.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "oct-dec-2024",
                slug: "october-to-december-2024",
                title: "OCTOBER TO DECEMBER 2024",
                files: [
                  {
                    id: "od24-1",
                    title: "CERTIFICATE UNDER REG 74(5) 21.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CERTIFICATE UNDER REG 74(5) 21.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-2",
                    title:
                      "CIRP ADDENDUM INTIMATION OF MEETING OF COC 28.11.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP ADDENDUM INTIMATION OF MEETING OF COC 28.11.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-3",
                    title:
                      "CIRP FILING OF RESOLUTION PLAN WITH TRIBUNAL 23.12.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP FILING OF RESOLUTION PLAN WITH TRIBUNAL 23.12.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-4",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 2 15.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 2 15.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-5",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 04.11.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 04.11.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-6",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 11.11.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 11.11.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-7",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 15.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 15.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-8",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 17.12.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 17.12.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-9",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 23.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 23.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-10",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 28.11.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP INTIMATION OF MEETING OF COC 28.11.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-11",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 04.11.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 04.11.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-12",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 15.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 15.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-13",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 15.11.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 15.11.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-14",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 19.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 19.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-15",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 22.12.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 22.12.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-16",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 26.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 26.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-17",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 30.11.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP OUTCOME OF MEETING OF COC 30.11.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-18",
                    title:
                      "CIRP RESOLUTION PLANS RECEIVED BY RESOLUTION PROFESSIONAL 20.11.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CIRP RESOLUTION PLANS RECEIVED BY RESOLUTION PROFESSIONAL 20.11.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-19",
                    title:
                      "CLARIFICATION REGARDING COMPLIANCE OF CORPORATE GOVERNANCE REPORT 21.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "CLARIFICATION REGARDING COMPLIANCE OF CORPORATE GOVERNANCE REPORT 21.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-20",
                    title: "OUTCOME OF AGM 01.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "OUTCOME OF AGM 01.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-21",
                    title: "SCRUTINIZER'S REPORT 02.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "SCRUTINIZER'S REPORT 02.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-22",
                    title: "STATEMENT UNDER REG 13 21.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "STATEMENT UNDER REG 13 21.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-23",
                    title: "TRADING WINDOW CLOSURE 01.10.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "TRADING WINDOW CLOSURE 01.10.2024.pdf"
                    ),
                  },
                  {
                    id: "od24-24",
                    title:
                      "UNAUDITED FINANCIAL RESUTLS PERIOD ENDED SEP 30, 2024 21.12.2024.pdf",
                    meta: "Oct - Dec 2024 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/OCTOBER TO DECEMBER 2024",
                      "UNAUDITED FINANCIAL RESUTLS PERIOD ENDED SEP 30, 2024 21.12.2024.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jan-mar-2025",
                slug: "january-to-march-2025",
                title: "JANUARY TO MARCH 2025",
                files: [
                  {
                    id: "jm25-1",
                    title: "CERTIFICATE UNDER REG 74(5) 15.01.2025.pdf",
                    meta: "Jan - Mar 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JANUARY TO MARCH 2025",
                      "CERTIFICATE UNDER REG 74(5) 15.01.2025.pdf"
                    ),
                  },
                  {
                    id: "jm25-2",
                    title:
                      "CIRP ADDENDUM INTIMATION OF MEETING OF COC 13.02.2025.pdf",
                    meta: "Jan - Mar 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JANUARY TO MARCH 2025",
                      "CIRP ADDENDUM INTIMATION OF MEETING OF COC 13.02.2025.pdf"
                    ),
                  },
                  {
                    id: "jm25-3",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 13.02.2025.pdf",
                    meta: "Jan - Mar 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JANUARY TO MARCH 2025",
                      "CIRP INTIMATION OF MEETING OF COC 13.02.2025.pdf"
                    ),
                  },
                  {
                    id: "jm25-4",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 27.03.2025.pdf",
                    meta: "Jan - Mar 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JANUARY TO MARCH 2025",
                      "CIRP INTIMATION OF MEETING OF COC 27.03.2025.pdf"
                    ),
                  },
                  {
                    id: "jm25-5",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 15.02.2025.pdf",
                    meta: "Jan - Mar 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JANUARY TO MARCH 2025",
                      "CIRP OUTCOME OF MEETING OF COC 15.02.2025.pdf"
                    ),
                  },
                  {
                    id: "jm25-6",
                    title: "STATMENT UNDER REG 13 01.02.2025.pdf",
                    meta: "Jan - Mar 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JANUARY TO MARCH 2025",
                      "STATMENT UNDER REG 13 01.02.2025.pdf"
                    ),
                  },
                  {
                    id: "jm25-7",
                    title: "TRADING WINDOW CLOSURE 01.01.2025.pdf",
                    meta: "Jan - Mar 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JANUARY TO MARCH 2025",
                      "TRADING WINDOW CLOSURE 01.01.2025.pdf"
                    ),
                  },
                  {
                    id: "jm25-8",
                    title:
                      "UNAUDITED FINANCIAL RESULT FOR THE QUARTER ENDED 31ST DECEMBER, 2024 21.02.2025.pdf",
                    meta: "Jan - Mar 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2024-25/JANUARY TO MARCH 2025",
                      "UNAUDITED FINANCIAL RESULT FOR THE QUARTER ENDED 31ST DECEMBER, 2024 21.02.2025.pdf"
                    ),
                  },
                ],
                folders: [],
              },
            ],
          },
          {
            id: "sei-fy-2025-26",
            slug: "fy-2025-26",
            title: "FY 2025-26",
            files: [],
            folders: [
              {
                id: "apr-jun-2025",
                slug: "april-to-june-2025",
                title: "APRIL TO JUNE 2025",
                files: [
                  {
                    id: "aj25-1",
                    title: "CERTIFICATE UNDER REG 74(5) 10.04.2025.pdf",
                    meta: "Apr - Jun 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/APRIL TO JUNE 2025",
                      "CERTIFICATE UNDER REG 74(5) 10.04.2025.pdf"
                    ),
                  },
                  {
                    id: "aj25-2",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 16.06.2025.pdf",
                    meta: "Apr - Jun 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/APRIL TO JUNE 2025",
                      "CIRP INTIMATION OF MEETING OF COC 16.06.2025.pdf"
                    ),
                  },
                  {
                    id: "aj25-3",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 21.04.2025.pdf",
                    meta: "Apr - Jun 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/APRIL TO JUNE 2025",
                      "CIRP INTIMATION OF MEETING OF COC 21.04.2025.pdf"
                    ),
                  },
                  {
                    id: "aj25-4",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 04.04.2025.pdf",
                    meta: "Apr - Jun 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/APRIL TO JUNE 2025",
                      "CIRP OUTCOME OF MEETING OF COC 04.04.2025.pdf"
                    ),
                  },
                  {
                    id: "aj25-5",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 25.04.2025.pdf",
                    meta: "Apr - Jun 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/APRIL TO JUNE 2025",
                      "CIRP OUTCOME OF MEETING OF COC 25.04.2025.pdf"
                    ),
                  },
                  {
                    id: "aj25-6",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 25.06.2025.pdf",
                    meta: "Apr - Jun 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/APRIL TO JUNE 2025",
                      "CIRP OUTCOME OF MEETING OF COC 25.06.2025.pdf"
                    ),
                  },
                  {
                    id: "aj25-7",
                    title: "TRADING WINDOW CLOSURE 02.04.2025.pdf",
                    meta: "Apr - Jun 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/APRIL TO JUNE 2025",
                      "TRADING WINDOW CLOSURE 02.04.2025.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jul-sep-2025",
                slug: "july-to-september-2025",
                title: "JULY TO SEPTEMBER 2025",
                files: [
                  {
                    id: "js25-1",
                    title:
                      "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR ENDED MARCH,2025 24.09.2025 R.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR ENDED MARCH,2025 24.09.2025 R.pdf"
                    ),
                  },
                  {
                    id: "js25-2",
                    title:
                      "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR ENDED MARCH,2025 24.09.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR ENDED MARCH,2025 24.09.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-3",
                    title: "CERTIFICATE UNDER REG 74(5) 09.07.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "CERTIFICATE UNDER REG 74(5) 09.07.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-4",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 10.07.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "CIRP INTIMATION OF MEETING OF COC 10.07.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-5",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 11.08.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "CIRP INTIMATION OF MEETING OF COC 11.08.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-6",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 22.09.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "CIRP INTIMATION OF MEETING OF COC 22.09.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-7",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 12.07.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "CIRP OUTCOME OF MEETING OF COC 12.07.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-8",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 14.08.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "CIRP OUTCOME OF MEETING OF COC 14.08.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-9",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 26.09.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "CIRP OUTCOME OF MEETING OF COC 26.09.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-10",
                    title: "INTIMATION UNDER REG 30 15.07.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "INTIMATION UNDER REG 30 15.07.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-11",
                    title: "NEWSPAPER PUBLICATION 26.09.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "NEWSPAPER PUBLICATION 26.09.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-12",
                    title:
                      "REASONS FOR DELAY IN SUBMISSION OF FINANCIAL RESULTS FOR THE QUARTER ENDED JUNE 30, 2025 16092025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "REASONS FOR DELAY IN SUBMISSION OF FINANCIAL RESULTS FOR THE QUARTER ENDED JUNE 30, 2025 16092025.pdf"
                    ),
                  },
                  {
                    id: "js25-13",
                    title:
                      "REASONS FOR DELAY IN SUBMISSION OF FINANCIAL RESULTS FOR THE QUARTER ENDED MARCH 31, 2025 27092025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "REASONS FOR DELAY IN SUBMISSION OF FINANCIAL RESULTS FOR THE QUARTER ENDED MARCH 31, 2025 27092025.pdf"
                    ),
                  },
                  {
                    id: "js25-14",
                    title:
                      "REG.24(A)- REVISED ANNUAL SECRETARIAL COMPLIANCE 23.08.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "REG.24(A)- REVISED ANNUAL SECRETARIAL COMPLIANCE 23.08.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-15",
                    title:
                      "REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 23.08.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 23.08.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-16",
                    title: "TRADING WINDOW CLOSURE 01.07.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "TRADING WINDOW CLOSURE 01.07.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-17",
                    title:
                      "UNAUDITED FINANCIAL RESULTS FOR THE QUARTER ENDED JUNE 2025 23.08.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "UNAUDITED FINANCIAL RESULTS FOR THE QUARTER ENDED JUNE 2025 23.08.2025.pdf"
                    ),
                  },
                  {
                    id: "js25-18",
                    title:
                      "UNAUDITED FINANCIAL RESULTS FOR THE QUARTER ENDED JUNE 2025 WITH LRR 25.08.2025.pdf",
                    meta: "Jul - Sep 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JULY TO SEPTEMBER 2025",
                      "UNAUDITED FINANCIAL RESULTS FOR THE QUARTER ENDED JUNE 2025 WITH LRR 25.08.2025.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "oct-dec-2025",
                slug: "october-to-december-2025",
                title: "OCTOBER TO DECEMBER 2025",
                files: [
                  {
                    id: "od25-1",
                    title:
                      "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR 2024-2025.pdf",
                    meta: "Oct - Dec 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/OCTOBER TO DECEMBER 2025",
                      "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR 2024-2025.pdf"
                    ),
                  },
                  {
                    id: "od25-2",
                    title: "CERTIFICATE UNDER REG 74(5) 09.10.2025.pdf",
                    meta: "Oct - Dec 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/OCTOBER TO DECEMBER 2025",
                      "CERTIFICATE UNDER REG 74(5) 09.10.2025.pdf"
                    ),
                  },
                  {
                    id: "od25-3",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 08.11.2025.pdf",
                    meta: "Oct - Dec 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/OCTOBER TO DECEMBER 2025",
                      "CIRP INTIMATION OF MEETING OF COC 08.11.2025.pdf"
                    ),
                  },
                  {
                    id: "od25-4",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 10.11.2025.pdf",
                    meta: "Oct - Dec 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/OCTOBER TO DECEMBER 2025",
                      "CIRP OUTCOME OF MEETING OF COC 10.11.2025.pdf"
                    ),
                  },
                  {
                    id: "od25-5",
                    title:
                      "FINANCIAL RESULTS PERIOD ENDED SEP 30, 2025 10.11.2025.pdf",
                    meta: "Oct - Dec 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/OCTOBER TO DECEMBER 2025",
                      "FINANCIAL RESULTS PERIOD ENDED SEP 30, 2025 10.11.2025.pdf"
                    ),
                  },
                  {
                    id: "od25-6",
                    title:
                      "FINANCIAL RESULTS PERIOD ENDED SEP 30, 2025 15.11.2025 r.pdf",
                    meta: "Oct - Dec 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/OCTOBER TO DECEMBER 2025",
                      "FINANCIAL RESULTS PERIOD ENDED SEP 30, 2025 15.11.2025 r.pdf"
                    ),
                  },
                  {
                    id: "od25-7",
                    title: "NEWSPAPER PUBLICATION 13.11.2025.pdf",
                    meta: "Oct - Dec 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/OCTOBER TO DECEMBER 2025",
                      "NEWSPAPER PUBLICATION 13.11.2025.pdf"
                    ),
                  },
                  {
                    id: "od25-8",
                    title: "TRADING WINDOW CLOSURE 01.10.2025.pdf",
                    meta: "Oct - Dec 2025 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/OCTOBER TO DECEMBER 2025",
                      "TRADING WINDOW CLOSURE 01.10.2025.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jan-mar-2026",
                slug: "january-to-march-2026",
                title: "JANUARY TO MARCH 2026",
                files: [
                  {
                    id: "jm26-1",
                    title: "CERTIFICATE UNDER REG 74(5) 13.01.2026.pdf",
                    meta: "Jan - Mar 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JANUARY TO MARCH 2026",
                      "CERTIFICATE UNDER REG 74(5) 13.01.2026.pdf"
                    ),
                  },
                  {
                    id: "jm26-2",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 23.01.2026.pdf",
                    meta: "Jan - Mar 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JANUARY TO MARCH 2026",
                      "CIRP INTIMATION OF MEETING OF COC 23.01.2026.pdf"
                    ),
                  },
                  {
                    id: "jm26-3",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 27.01.2026.pdf",
                    meta: "Jan - Mar 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JANUARY TO MARCH 2026",
                      "CIRP OUTCOME OF MEETING OF COC 27.01.2026.pdf"
                    ),
                  },
                  {
                    id: "jm26-4",
                    title:
                      "FINANCIAL RESULTS FOR THE PERIOD ENDED 31.12.2025 05.02.2026.pdf",
                    meta: "Jan - Mar 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JANUARY TO MARCH 2026",
                      "FINANCIAL RESULTS FOR THE PERIOD ENDED 31.12.2025 05.02.2026.pdf"
                    ),
                  },
                  {
                    id: "jm26-5",
                    title:
                      "FINANCIAL RESULTS FOR THE PERIOD ENDED 31.12.2025 27.01.2026.pdf",
                    meta: "Jan - Mar 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JANUARY TO MARCH 2026",
                      "FINANCIAL RESULTS FOR THE PERIOD ENDED 31.12.2025 27.01.2026.pdf"
                    ),
                  },
                  {
                    id: "jm26-6",
                    title: "NEWSPAPER PUBLICATION 30.01.2026.pdf",
                    meta: "Jan - Mar 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JANUARY TO MARCH 2026",
                      "NEWSPAPER PUBLICATION 30.01.2026.pdf"
                    ),
                  },
                  {
                    id: "jm26-7",
                    title: "TRADING WINDOW CLOSURE 01.01.2026.pdf",
                    meta: "Jan - Mar 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2025-26/JANUARY TO MARCH 2026",
                      "TRADING WINDOW CLOSURE 01.01.2026.pdf"
                    ),
                  },
                ],
                folders: [],
              },
            ],
          },
          {
            id: "sei-fy-2026-27",
            slug: "fy-2026-27",
            title: "FY 2026-27",
            files: [],
            folders: [
              {
                id: "apr-jun-2026",
                slug: "april-to-june-2026",
                title: "APRIL TO JUNE 2026",
                files: [
                  {
                    id: "aj26-1",
                    title:
                      "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR 2025-2026 29.05.2026.pdf",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026",
                      "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR 2025-2026 29.05.2026.pdf"
                    ),
                  },
                  {
                    id: "aj26-2",
                    title: "CERTIFICATE UNDER REG 74(5) 15.04.2026.pdf",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026",
                      "CERTIFICATE UNDER REG 74(5) 15.04.2026.pdf"
                    ),
                  },
                  {
                    id: "aj26-3",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 24.04.2026.pdf",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026",
                      "CIRP INTIMATION OF MEETING OF COC 24.04.2026.pdf"
                    ),
                  },
                  {
                    id: "aj26-4",
                    title:
                      "CIRP INTIMATION OF MEETING OF COC 28.05.2026.pdf",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026",
                      "CIRP INTIMATION OF MEETING OF COC 28.05.2026.pdf"
                    ),
                  },
                  {
                    id: "aj26-5",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 28.04.2026.pdf",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026",
                      "CIRP OUTCOME OF MEETING OF COC 28.04.2026.pdf"
                    ),
                  },
                  {
                    id: "aj26-6",
                    title:
                      "CIRP OUTCOME OF MEETING OF COC 29.05.2026.pdf",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026",
                      "CIRP OUTCOME OF MEETING OF COC 29.05.2026.pdf"
                    ),
                  },
                  {
                    id: "aj26-7",
                    title: "NEWSPAPER PUBLICATION 02.06.2026.pdf",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026",
                      "NEWSPAPER PUBLICATION 02.06.2026.pdf"
                    ),
                  },
                  {
                    id: "aj26-8",
                    title:
                      "REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 08.06.2026.pdf",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026",
                      "REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 08.06.2026.pdf"
                    ),
                  },
                  {
                    id: "aj26-9",
                    title: "TRADING WINDOW CLOSURE 01.04.2026.pdf",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026",
                      "TRADING WINDOW CLOSURE 01.04.2026.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jul-sep-2026",
                slug: "july-to-september-2026",
                title: "JULY TO SEPTEMBER 2026",
                files: [
                  {
                    id: "js26-1",
                    title:
                      "APPROVAL OF RESOLUTION PLAN BY TRIBUNAL 15.07.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "APPROVAL OF RESOLUTION PLAN BY TRIBUNAL 15.07.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-2",
                    title: "BOARD MEETING INTIMATION 24.09.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "BOARD MEETING INTIMATION 24.09.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-3",
                    title: "CERTIFICATE UNDER REG 74(5) 15.07.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "CERTIFICATE UNDER REG 74(5) 15.07.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-4",
                    title: "CLARIFICATION LETTER 17.09.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "CLARIFICATION LETTER 17.09.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-5",
                    title:
                      "CLARIFICATION PURSUANT TO SUBMISSION OF UNAUDITED FINANCIAL RESULT FOR THE QUARTER ENDED 30TH JUNE, 2026 11.08.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "CLARIFICATION PURSUANT TO SUBMISSION OF UNAUDITED FINANCIAL RESULT FOR THE QUARTER ENDED 30TH JUNE, 2026 11.08.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-6",
                    title:
                      "CLARIFICATION REGARDING ANNOUNCEMENT OF CHANGE IN DIRECTORATE AS PER REGULATION 30 11.09.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "CLARIFICATION REGARDING ANNOUNCEMENT OF CHANGE IN DIRECTORATE AS PER REGULATION 30 11.09.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-7",
                    title:
                      "INTIMATION UNDER REG 30 CHANG IN MANAGMENT 08.09.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "INTIMATION UNDER REG 30 CHANG IN MANAGMENT 08.09.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-8",
                    title:
                      "INTIMATION UNDER REG 30 CHANG IN MANAGMENT 25.09.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "INTIMATION UNDER REG 30 CHANG IN MANAGMENT 25.09.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-9",
                    title: "NEWSPAPER PUBLICATION 14.08.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "NEWSPAPER PUBLICATION 14.08.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-10",
                    title:
                      "OUTCOME OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "OUTCOME OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-11",
                    title: "OUTCOME OF THE BAORD MEETING 24.09.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "OUTCOME OF THE BAORD MEETING 24.09.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-12",
                    title:
                      "PRIOR INTIMATION OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "PRIOR INTIMATION OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026.pdf"
                    ),
                  },
                  {
                    id: "js26-13",
                    title: "TRADING WINDOW CLOSURE 01.07.2026.pdf",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026",
                      "TRADING WINDOW CLOSURE 01.07.2026.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "oct-dec-2026",
                slug: "october-to-december-2026",
                title: "OCTOBER TO DECEMBER 2026",
                files: [
                  {
                    id: "od26-1",
                    title: "CERTIFICATE UNDER REG 74(5) 08.10.2026.pdf",
                    meta: "Oct - Dec 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/OCTOBER TO DECEMBER 2026",
                      "CERTIFICATE UNDER REG 74(5) 08.10.2026.pdf"
                    ),
                  },
                  {
                    id: "od26-2",
                    title: "OUTCOME OF THE BOARD MEETING 29.10.2026.pdf",
                    meta: "Oct - Dec 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/OCTOBER TO DECEMBER 2026",
                      "OUTCOME OF THE BOARD MEETING 29.10.2026.pdf"
                    ),
                  },
                  {
                    id: "od26-3",
                    title: "TRADING WINDOW CLOSURE 01.10.2026.pdf",
                    meta: "Oct - Dec 2026 · PDF",
                    status: "Published",
                    href: pdfHref(
                      "STOCK EXCHANGE INFOMATION/FY 2026-27/OCTOBER TO DECEMBER 2026",
                      "TRADING WINDOW CLOSURE 01.10.2026.pdf"
                    ),
                  },
                ],
                folders: [],
              },
              {
                id: "jan-mar-2027",
                slug: "january-to-march-2027",
                title: "JANUARY TO MARCH 2027",
                files: [],
                folders: [],
              },
            ],
          },
        ],
      },
      {
        id: "newspaper-publication",
        slug: "newspaper-publication",
        title: "NEWSPAPER PUBLICATION",
        subtitle: "Public notices and newspaper publications.",
        files: [
          {
            id: "np-1",
            title: "NEWSPAPER PUBLICATION 02.06.2026.pdf",
            meta: "Newspaper Publication · PDF",
            status: "Published",
            href: pdfHref(
              "NEWSPAPER PUBLICATION",
              "NEWSPAPER PUBLICATION 02.06.2026.pdf"
            ),
          },
          {
            id: "np-2",
            title: "NEWSPAPER PUBLICATION 14.08.2026.pdf",
            meta: "Newspaper Publication · PDF",
            status: "Published",
            href: pdfHref(
              "NEWSPAPER PUBLICATION",
              "NEWSPAPER PUBLICATION 14.08.2026.pdf"
            ),
          },
        ],
        folders: [],
      },
      {
        id: "notice-of-board-meeting",
        slug: "notice-of-board-meeting",
        title: "NOTICE OF BOARD MEETING",
        subtitle: "Board meeting intimations and notices.",
        files: [
          {
            id: "nbm-1",
            title: "BOARD MEETING INTIMATION 24.09.2026.pdf",
            meta: "Board Meeting · PDF",
            status: "Published",
            href: pdfHref(
              "NOTICE OF BOARD MEETING",
              "BOARD MEETING INTIMATION 24.09.2026.pdf"
            ),
          },
        ],
        folders: [],
      },
      {
        id: "shp",
        slug: "shp",
        title: "SHP",
        subtitle: "Shareholding Pattern filings.",
        files: [
          {
            id: "shp-1",
            title: "SHAREHOLDING PATTERN AS ON 30.06.2025.pdf",
            meta: "Shareholding Pattern · PDF",
            status: "Published",
            href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.06.2025.pdf"),
          },
          {
            id: "shp-2",
            title: "SHAREHOLDING PATTERN AS ON 30.06.2026.pdf",
            meta: "Shareholding Pattern · PDF",
            status: "Published",
            href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.06.2026.pdf"),
          },
          {
            id: "shp-3",
            title: "SHAREHOLDING PATTERN AS ON 30.09.2025.pdf",
            meta: "Shareholding Pattern · PDF",
            status: "Published",
            href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.09.2025.pdf"),
          },
          {
            id: "shp-4",
            title: "SHAREHOLDING PATTERN AS ON 30.09.2026.pdf",
            meta: "Shareholding Pattern · PDF",
            status: "Published",
            href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.09.2026.pdf"),
          },
          {
            id: "shp-5",
            title: "SHAREHOLDING PATTERN AS ON 31.03.2025.pdf",
            meta: "Shareholding Pattern · PDF",
            status: "Published",
            href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 31.03.2025.pdf"),
          },
          {
            id: "shp-6",
            title: "SHAREHOLDING PATTERN AS ON 31.03.2026.pdf",
            meta: "Shareholding Pattern · PDF",
            status: "Published",
            href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 31.03.2026.pdf"),
          },
          {
            id: "shp-7",
            title: "SHAREHOLDING PATTERN AS ON 31.12.2025.pdf",
            meta: "Shareholding Pattern · PDF",
            status: "Published",
            href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 31.12.2025.pdf"),
          },
        ],
        folders: [],
      },
      {
        id: "general-disclosures",
        slug: "general-disclosures",
        title: "GENERAL DISCLOSURES & DOCUMENTS",
        subtitle: "Corporate documents, orders, resolution plan, and disclosures.",
        files: [
          {
            id: "gd-1",
            title: "CTC order dt_09.07.2026.pdf",
            meta: "Order · PDF",
            status: "Published",
            href: pdfHref("", "CTC order dt_09.07.2026.pdf"),
          },
          {
            id: "gd-2",
            title: "MOA & AOA_ Jatalia.pdf",
            meta: "Charter Document · PDF",
            status: "Published",
            href: pdfHref("", "MOA & AOA_ Jatalia.pdf"),
          },
          {
            id: "gd-3",
            title: "Norfolk_Jatalia_Resolution_Plan_compressed.pdf",
            meta: "Resolution Plan · PDF",
            status: "Published",
            href: pdfHref("", "Norfolk_Jatalia_Resolution_Plan_compressed.pdf"),
          },
          {
            id: "gd-4",
            title: "ABOUT US.docx",
            meta: "Company Profile · DOCX",
            fileType: "DOCX",
            status: "Published",
            href: pdfHref("", "ABOUT US.docx"),
          },
          {
            id: "gd-5",
            title:
              "Details as per regulation 46(2)(ab) of SEBI (Listing Obligations And Disclosure.docx",
            meta: "SEBI Reg 46(2)(ab) · DOCX",
            fileType: "DOCX",
            status: "Published",
            href: pdfHref(
              "",
              "Details as per regulation 46(2)(ab) of SEBI (Listing Obligations And Disclosure.docx"
            ),
          },
          {
            id: "gd-6",
            title: "DETAILS OF BUSINESS.docx",
            meta: "Business Overview · DOCX",
            fileType: "DOCX",
            status: "Published",
            href: pdfHref("", "DETAILS OF BUSINESS.docx"),
          },
          {
            id: "gd-7",
            title: "Key Management Team.docx",
            meta: "Management · DOCX",
            fileType: "DOCX",
            status: "Published",
            href: pdfHref("", "Key Management Team.docx"),
          },
        ],
        folders: [],
      },
    ],
  },

  cirp: {
    title: "CIRP",
    subtitle:
      "Corporate Insolvency Resolution Process orders, forms, and lists.",
    notice: "All CIRP related orders, EOIs, forms, and creditor lists.",
    folders: [
      {
        id: "cirp-folder",
        slug: "cirp",
        title: "CIRP",
        files: [
          {
            id: "cirp-1",
            title: "Appointment-of-RP_Order.pdf",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Appointment-of-RP_Order.pdf"),
          },
          {
            id: "cirp-2",
            title: "Commencement-of-C.I.R.P-Order 02.04.2024.pdf",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref(
              "CIRP",
              "Commencement-of-C.I.R.P-Order 02.04.2024.pdf"
            ),
          },
          {
            id: "cirp-3",
            title: "Detailed-Invitation-of-1st-EOI_Jatalia-Global.pdf",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref(
              "CIRP",
              "Detailed-Invitation-of-1st-EOI_Jatalia-Global.pdf"
            ),
          },
          {
            id: "cirp-4",
            title: "Detailed-Invitation-of-2nd-EOI-_Jatalia-Global.pdf",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref(
              "CIRP",
              "Detailed-Invitation-of-2nd-EOI-_Jatalia-Global.pdf"
            ),
          },
          {
            id: "cirp-5",
            title:
              "Detailed-Invitation-of-expression-of-Interest_Jatalia-Global.pdf",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref(
              "CIRP",
              "Detailed-Invitation-of-expression-of-Interest_Jatalia-Global.pdf"
            ),
          },
          {
            id: "cirp-6",
            title: "Form-A.pdf",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Form-A.pdf"),
          },
          {
            id: "cirp-7",
            title: "Form-G-2.pdf",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Form-G-2.pdf"),
          },
          {
            id: "cirp-8",
            title: "Form-G.pdf",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Form-G.pdf"),
          },
          {
            id: "cirp-9",
            title: "List-of-creditors-and-COC-as-on-16.04.2024.pdf",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref(
              "CIRP",
              "List-of-creditors-and-COC-as-on-16.04.2024.pdf"
            ),
          },
          {
            id: "cirp-10",
            title: "List-of-Creditors-and-COC-as-on-25.06.2024.pdf",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref(
              "CIRP",
              "List-of-Creditors-and-COC-as-on-25.06.2024.pdf"
            ),
          },
          {
            id: "cirp-11",
            title: "Updated-List-of-Creditor.pdf",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Updated-List-of-Creditor.pdf"),
          },
        ],
        folders: [],
      },
    ],
  },

  resources: {
    title: "Investor resources",
    subtitle:
      "ISR forms, nomination forms, and shareholder service requests.",
    notice: "Downloadable investor forms and shareholder service documents.",
    folders: [
      {
        id: "investor-resources-folder",
        slug: "investor-resources",
        title: "INVERSTOR RESOURCES",
        files: [
          {
            id: "ir-1",
            title: "Form_ISR_5.pdf",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref("INVERSTOR RESOURCES", "Form_ISR_5.pdf"),
          },
          {
            id: "ir-2",
            title:
              "Form_ISR-1_REQUEST_FOR_REGISTERING_PAN__KYC_DETAILS_OR_CHANGES__UPDATION.pdf",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref(
              "INVERSTOR RESOURCES",
              "Form_ISR-1_REQUEST_FOR_REGISTERING_PAN__KYC_DETAILS_OR_CHANGES__UPDATION.pdf"
            ),
          },
          {
            id: "ir-3",
            title:
              "Form_ISR-2_Confirmation_of_Signature_of_securities_holder_by_the_Banker.pdf",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref(
              "INVERSTOR RESOURCES",
              "Form_ISR-2_Confirmation_of_Signature_of_securities_holder_by_the_Banker.pdf"
            ),
          },
          {
            id: "ir-4",
            title:
              "Form_ISR-3_Declaration_Form_for_Opting-out_of_Nomination.pdf",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref(
              "INVERSTOR RESOURCES",
              "Form_ISR-3_Declaration_Form_for_Opting-out_of_Nomination.pdf"
            ),
          },
          {
            id: "ir-5",
            title: "Form_ISR-4_Duplicate_and_other_serices_in_demat.pdf",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref(
              "INVERSTOR RESOURCES",
              "Form_ISR-4_Duplicate_and_other_serices_in_demat.pdf"
            ),
          },
          {
            id: "ir-6",
            title: "Form_No._SH-13_Nomination_Form.pdf",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref(
              "INVERSTOR RESOURCES",
              "Form_No._SH-13_Nomination_Form.pdf"
            ),
          },
          {
            id: "ir-7",
            title: "Form_No._SH-14_Cancellation_or_Variation_of_Nomination.pdf",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref(
              "INVERSTOR RESOURCES",
              "Form_No._SH-14_Cancellation_or_Variation_of_Nomination.pdf"
            ),
          },
        ],
        folders: [],
      },
    ],
  },
};