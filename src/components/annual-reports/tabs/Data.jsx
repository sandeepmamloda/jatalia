// /* ---------- Investor Documents Data: full updated folder & file structure ---------- */

// export const DEFAULT_TAB = "annual";
// export const ITEM_META = "Investor Relations · PDF";
// export const ITEM_STATUS = "Published";
// export const FILE_TYPE = "PDF";
// export const EMPTY_TEXT = "Documents for this section will be published here.";

// const BASE_PATH = "/files/investor-relations";

// function pdfHref(folderPath, fileName) {
//   return encodeURI(
//     folderPath ? `${BASE_PATH}/${folderPath}/${fileName}` : `${BASE_PATH}/${fileName}`
//   );
// }

// export const tabs = [
//   { id: "annual", label: "Annual reports & Annual returns" },
//   { id: "financial", label: "Financial results" },
//   { id: "filings", label: "Exchange & disclosures" },
//   { id: "cirp", label: "CIRP" },
//   { id: "resources", label: "Investor resources" },
// ];

// export const panels = {
//   annual: {
//     title: " Annual Report, Annual Return and Secretarial Compliance Report",
//     subtitle:
//       "Annual reports, annual returns, and secretarial compliance reports.",
//     notice:
//       "Click a folder to browse its documents or click any PDF to open it.",
//     folders: [
//       {
//         id: "annual-report",
//         slug: "annual-report",
//         title: "ANNUAL REPORT",
//         subtitle: "Annual reports published for shareholders.",
//         files: [],
//         folders: [],
//       },
//       {
//         id: "annual-return",
//         slug: "annual-return",
//         title: "ANNUAL RETURN",
//         subtitle: "Financial year-wise annual return filings.",
//         files: [],
//         folders: [],
//       },
//       {
//         id: "annual-secretarial-compliance-report",
//         slug: "annual-secretarial-compliance-report",
//         title: "ANNUAL SECRETARIAL COMPALINCE REPORT",
//         subtitle: "Annual secretarial compliance reports under Regulation 24A.",
//         files: [
//           {
//             id: "ascr-25-26",
//             title: "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2025-26",
//             meta: "FY 2025-26 · PDF",
//             status: "Published",
//             href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2025-26.pdf"),
//           },
//           {
//             id: "ascr-24-25",
//             title: "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2024-25",
//             meta: "FY 2024-25 · PDF",
//             status: "Published",
//             href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2024-25.pdf"),
//           },
//           {
//             id: "ascr-23-24",
//             title: "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2023-24",
//             meta: "FY 2023-24 · PDF",
//             status: "Published",
//             href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2023-24.pdf"),
//           },
//           {
//             id: "ascr-22-23",
//             title: "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2022-23",
//             meta: "FY 2022-23 · PDF",
//             status: "Published",
//             href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2022-23.pdf"),
//           },
//           {
//             id: "ascr-21-22",
//             title: "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2021-22",
//             meta: "FY 2021-22 · PDF",
//             status: "Published",
//             href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2021-22.pdf"),
//           },
//           {
//             id: "ascr-20-21",
//             title: "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2020-21",
//             meta: "FY 2020-21 · PDF",
//             status: "Published",
//             href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2020-21.pdf"),
//           },
//         ],
//         folders: [],
//       },
//     ],
//   },

//   financial: {
//     title: "Financial results",
//     subtitle:
//       "Audited and unaudited financial results organised by financial year.",
//     notice:
//       "Select any Financial Year folder to browse its period-wise PDFs.",
//     folders: [
//       {
//         id: "financial-results-root",
//         slug: "financial-results",
//         title: "FINANCIAL RESULTS",
//         subtitle: "Financial results across FY 2021-22 to FY 2026-27.",
//         files: [],
//         folders: [
//           {
//             id: "fy-2026-27",
//             slug: "fy-2026-27",
//             title: "FY 2026-27",
//             files: [
//               {
//                 id: "fr-2627-1",
//                 title: "UNAUDITED FINANCIAL RESULTS UNDER CIRP-JUNE 30,2026",
//                 meta: "FY 2026-27 · PDF",
//                 status: "Published",
//                 href: pdfHref("FINANCIAL RESULTS/FY 2026-27", "UNAUDITED FINANCIAL RESULTS UNDER CIRP-JUNE 30,2026.pdf"),
//               },
//             ],
//             folders: [],
//           },
//         ],
//       },
//     ],
//   },

//   filings: {
//     title: "Exchange & disclosures",
//     subtitle:
//       "Stock exchange information, shareholding patterns, newspaper publications, and board meeting notices.",
//     notice:
//       "Open nested folders (such as STOCK EXCHANGE INFOMATION -> FY 2026-27 -> JULY TO SEPTEMBER 2026) to view quarter-wise PDFs.",
//     folders: [
//       {
//         id: "stock-exchange-information",
//         slug: "stock-exchange-information",
//         title: "STOCK EXCHANGE INFOMATION",
//         subtitle: "Stock exchange intimations, compliances, and disclosures.",
//         files: [],
//         folders: [
//           {
//             id: "sei-fy-2026-27",
//             slug: "fy-2026-27",
//             title: "FY 2026-27",
//             files: [],
//             folders: [
//               {
//                 id: "jan-mar-2027",
//                 slug: "january-to-march-2027",
//                 title: "JANUARY TO MARCH 2027",
//                 files: [],
//                 folders: [],
//               },
//               {
//                 id: "oct-dec-2026",
//                 slug: "october-to-december-2026",
//                 title: "OCTOBER TO DECEMBER 2026",
//                 files: [
//                   {
//                     id: "od26-4",
//                     title: "Updation of Corporate Information December 2026",
//                     meta: "Oct - Dec 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/OCTOBER TO DECEMBER 2026", "Updation of Corporate Information December 2026.pdf"),
//                   },
//                   {
//                     id: "od26-2",
//                     title: "OUTCOME OF THE BOARD MEETING 29.10.2026",
//                     meta: "Oct - Dec 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/OCTOBER TO DECEMBER 2026", "OUTCOME OF THE BOARD MEETING 29.10.2026.pdf"),
//                   },
//                   {
//                     id: "od26-1",
//                     title: "CERTIFICATE UNDER REG 74(5) 08.10.2026",
//                     meta: "Oct - Dec 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/OCTOBER TO DECEMBER 2026", "CERTIFICATE UNDER REG 74(5) 08.10.2026.pdf"),
//                   },
//                   {
//                     id: "od26-3",
//                     title: "TRADING WINDOW CLOSURE 01.10.2026",
//                     meta: "Oct - Dec 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/OCTOBER TO DECEMBER 2026", "TRADING WINDOW CLOSURE 01.10.2026.pdf"),
//                   },
//                 ],
//                 folders: [],
//               },
//               {
//                 id: "jul-sep-2026",
//                 slug: "july-to-september-2026",
//                 title: "JULY TO SEPTEMBER 2026",
//                 files: [
//                   {
//                     id: "js26-8",
//                     title: "INTIMATION UNDER REG 30 CHANG IN MANAGMENT 25.09.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "INTIMATION UNDER REG 30 CHANG IN MANAGMENT 25.09.2026.pdf"),
//                   },
//                   {
//                     id: "js26-11",
//                     title: "OUTCOME OF THE BAORD MEETING 24.09.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "OUTCOME OF THE BAORD MEETING 24.09.2026.pdf"),
//                   },
//                   {
//                     id: "js26-2",
//                     title: "BOARD MEETING INTIMATION 24.09.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "BOARD MEETING INTIMATION 24.09.2026.pdf"),
//                   },
//                   {
//                     id: "js26-4",
//                     title: "CLARIFICATION LETTER 17.09.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "CLARIFICATION LETTER 17.09.2026.pdf"),
//                   },
//                   {
//                     id: "js26-6",
//                     title: "CLARIFICATION REGARDING ANNOUNCEMENT OF CHANGE IN DIRECTORATE AS PER REGULATION 30 11.09.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "CLARIFICATION REGARDING ANNOUNCEMENT OF CHANGE IN DIRECTORATE AS PER REGULATION 30 11.09.2026.pdf"),
//                   },
//                   {
//                     id: "js26-7",
//                     title: "INTIMATION UNDER REG 30 CHANG IN MANAGMENT 08.09.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "INTIMATION UNDER REG 30 CHANG IN MANAGMENT 08.09.2026.pdf"),
//                   },
//                   {
//                     id: "js26-10",
//                     title: "OUTCOME OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "OUTCOME OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026.pdf"),
//                   },
//                   {
//                     id: "js26-12",
//                     title: "PRIOR INTIMATION OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "PRIOR INTIMATION OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026.pdf"),
//                   },
//                   {
//                     id: "js26-9",
//                     title: "NEWSPAPER PUBLICATION 14.08.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "NEWSPAPER PUBLICATION 14.08.2026.pdf"),
//                   },
//                   {
//                     id: "js26-5",
//                     title: "CLARIFICATION PURSUANT TO SUBMISSION OF UNAUDITED FINANCIAL RESULT FOR THE QUARTER ENDED 30TH JUNE, 2026 11.08.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "CLARIFICATION PURSUANT TO SUBMISSION OF UNAUDITED FINANCIAL RESULT FOR THE QUARTER ENDED 30TH JUNE, 2026 11.08.2026.pdf"),
//                   },
//                   {
//                     id: "js26-1",
//                     title: "APPROVAL OF RESOLUTION PLAN BY TRIBUNAL 15.07.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "APPROVAL OF RESOLUTION PLAN BY TRIBUNAL 15.07.2026.pdf"),
//                   },
//                   {
//                     id: "js26-3",
//                     title: "CERTIFICATE UNDER REG 74(5) 15.07.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "CERTIFICATE UNDER REG 74(5) 15.07.2026.pdf"),
//                   },
//                   {
//                     id: "js26-13",
//                     title: "TRADING WINDOW CLOSURE 01.07.2026",
//                     meta: "Jul - Sep 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "TRADING WINDOW CLOSURE 01.07.2026.pdf"),
//                   },
//                 ],
//                 folders: [],
//               },
//               {
//                 id: "apr-jun-2026",
//                 slug: "april-to-june-2026",
//                 title: "APRIL TO JUNE 2026",
//                 files: [
//                   {
//                     id: "aj26-8",
//                     title: "REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 08.06.2026",
//                     meta: "Apr - Jun 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 08.06.2026.pdf"),
//                   },
//                   {
//                     id: "aj26-7",
//                     title: "NEWSPAPER PUBLICATION 02.06.2026",
//                     meta: "Apr - Jun 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "NEWSPAPER PUBLICATION 02.06.2026.pdf"),
//                   },
//                   {
//                     id: "aj26-1",
//                     title: "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR 2025-2026 29.05.2026",
//                     meta: "Apr - Jun 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR 2025-2026 29.05.2026.pdf"),
//                   },
//                   {
//                     id: "aj26-6",
//                     title: "CIRP OUTCOME OF MEETING OF COC 29.05.2026",
//                     meta: "Apr - Jun 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "CIRP OUTCOME OF MEETING OF COC 29.05.2026.pdf"),
//                   },
//                   {
//                     id: "aj26-4",
//                     title: "CIRP INTIMATION OF MEETING OF COC 28.05.2026",
//                     meta: "Apr - Jun 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "CIRP INTIMATION OF MEETING OF COC 28.05.2026.pdf"),
//                   },
//                   {
//                     id: "aj26-5",
//                     title: "CIRP OUTCOME OF MEETING OF COC 28.04.2026",
//                     meta: "Apr - Jun 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "CIRP OUTCOME OF MEETING OF COC 28.04.2026.pdf"),
//                   },
//                   {
//                     id: "aj26-3",
//                     title: "CIRP INTIMATION OF MEETING OF COC 24.04.2026",
//                     meta: "Apr - Jun 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "CIRP INTIMATION OF MEETING OF COC 24.04.2026.pdf"),
//                   },
//                   {
//                     id: "aj26-2",
//                     title: "CERTIFICATE UNDER REG 74(5) 15.04.2026",
//                     meta: "Apr - Jun 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "CERTIFICATE UNDER REG 74(5) 15.04.2026.pdf"),
//                   },
//                   {
//                     id: "aj26-9",
//                     title: "TRADING WINDOW CLOSURE 01.04.2026",
//                     meta: "Apr - Jun 2026 · PDF",
//                     status: "Published",
//                     href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "TRADING WINDOW CLOSURE 01.04.2026.pdf"),
//                   },
//                 ],
//                 folders: [],
//               },
//             ],
//           },
//         ],
//       },
//       {
//         id: "newspaper-publication",
//         slug: "newspaper-publication",
//         title: "NEWSPAPER PUBLICATION",
//         subtitle: "Public notices and newspaper publications.",
//         files: [
//           {
//             id: "np-2",
//             title: "NEWSPAPER PUBLICATION 14.08.2026",
//             meta: "Newspaper Publication · PDF",
//             status: "Published",
//             href: pdfHref("NEWSPAPER PUBLICATION", "NEWSPAPER PUBLICATION 14.08.2026.pdf"),
//           },
//           {
//             id: "np-1",
//             title: "NEWSPAPER PUBLICATION 02.06.2026",
//             meta: "Newspaper Publication · PDF",
//             status: "Published",
//             href: pdfHref("NEWSPAPER PUBLICATION", "NEWSPAPER PUBLICATION 02.06.2026.pdf"),
//           },
//         ],
//         folders: [],
//       },
//       {
//         id: "notice-of-board-meeting",
//         slug: "notice-of-board-meeting",
//         title: "NOTICE OF BOARD MEETING",
//         subtitle: "Board meeting intimations and notices.",
//         files: [
//           {
//             id: "nbm-1",
//             title: "BOARD MEETING INTIMATION 24.09.2026",
//             meta: "Board Meeting · PDF",
//             status: "Published",
//             href: pdfHref("NOTICE OF BOARD MEETING", "BOARD MEETING INTIMATION 24.09.2026.pdf"),
//           },
//         ],
//         folders: [],
//       },
//       {
//         id: "shp",
//         slug: "shp",
//         title: "SHP",
//         subtitle: "Shareholding Pattern filings.",
//         files: [
//           {
//             id: "shp-4",
//             title: "SHAREHOLDING PATTERN AS ON 30.09.2026",
//             meta: "Shareholding Pattern · PDF",
//             status: "Published",
//             href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.09.2026.pdf"),
//           },
//           {
//             id: "shp-2",
//             title: "SHAREHOLDING PATTERN AS ON 30.06.2026",
//             meta: "Shareholding Pattern · PDF",
//             status: "Published",
//             href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.06.2026.pdf"),
//           },
//           // {
//           //   id: "shp-3",
//           //   title: "SHAREHOLDING PATTERN AS ON 30.09.2025",
//           //   meta: "Shareholding Pattern · PDF",
//           //   status: "Published",
//           //   href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.09.2025.pdf"),
//           // },
//           // {
//           //   id: "shp-1",
//           //   title: "SHAREHOLDING PATTERN AS ON 30.06.2025",
//           //   meta: "Shareholding Pattern · PDF",
//           //   status: "Published",
//           //   href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.06.2025.pdf"),
//           // },
//         ],
//         folders: [],
//       },
//       {
//         id: "general-disclosures",
//         slug: "general-disclosures",
//         title: "GENERAL DISCLOSURES & DOCUMENTS",
//         subtitle: "Corporate documents, orders, resolution plan, and disclosures.",
//         files: [
//           {
//             id: "gd-1",
//             title: "CTC order dt_09.07.2026",
//             meta: "Order · PDF",
//             status: "Published",
//             href: pdfHref("", "CTC order dt_09.07.2026.pdf"),
//           },
//           {
//             id: "gd-2",
//             title: "MOA & AOA_ Jatalia",
//             meta: "Charter Document · PDF",
//             status: "Published",
//             href: pdfHref("", "MOA & AOA_ Jatalia.pdf"),
//           },
//           {
//             id: "gd-3",
//             title: "Norfolk_Jatalia_Resolution_Plan_compressed",
//             meta: "Resolution Plan · PDF",
//             status: "Published",
//             href: pdfHref("", "Norfolk_Jatalia_Resolution_Plan_compressed.pdf"),
//           },
//         ],
//         folders: [],
//       },
//     ],
//   },

//   cirp: {
//     title: "CIRP",
//     subtitle:
//       "Corporate Insolvency Resolution Process orders, forms, and lists.",
//     notice:
//       "All CIRP related orders, EOIs, forms, and creditor lists.",
//     folders: [
//       {
//         id: "cirp-folder",
//         slug: "cirp",
//         title: "CIRP",
//         files: [
//           {
//             id: "cirp-1",
//             title: "Appointment-of-RP_Order",
//             meta: "CIRP · PDF",
//             status: "Published",
//             href: pdfHref("CIRP", "Appointment-of-RP_Order.pdf"),
//           },
//           {
//             id: "cirp-2",
//             title: "Commencement-of-C.I.R.P-Order 02.04.2024",
//             meta: "CIRP · PDF",
//             status: "Published",
//             href: pdfHref("CIRP", "Commencement-of-C.I.R.P-Order 02.04.2024.pdf"),
//           },
//           {
//             id: "cirp-3",
//             title: "Detailed-Invitation-of-1st-EOI_Jatalia-Global",
//             meta: "CIRP · PDF",
//             status: "Published",
//             href: pdfHref("CIRP", "Detailed-Invitation-of-1st-EOI_Jatalia-Global.pdf"),
//           },
//           {
//             id: "cirp-4",
//             title: "Detailed-Invitation-of-2nd-EOI-_Jatalia-Global",
//             meta: "CIRP · PDF",
//             status: "Published",
//             href: pdfHref("CIRP", "Detailed-Invitation-of-2nd-EOI-_Jatalia-Global.pdf"),
//           },
//           {
//             id: "cirp-5",
//             title: "Detailed-Invitation-of-expression-of-Interest_Jatalia-Global",
//             meta: "CIRP · PDF",
//             status: "Published",
//             href: pdfHref("CIRP", "Detailed-Invitation-of-expression-of-Interest_Jatalia-Global.pdf"),
//           },
//           {
//             id: "cirp-6",
//             title: "Form-A",
//             meta: "CIRP · PDF",
//             status: "Published",
//             href: pdfHref("CIRP", "Form-A.pdf"),
//           },
//           {
//             id: "cirp-7",
//             title: "Form-G-2",
//             meta: "CIRP · PDF",
//             status: "Published",
//             href: pdfHref("CIRP", "Form-G-2.pdf"),
//           },
//           {
//             id: "cirp-8",
//             title: "Form-G",
//             meta: "CIRP · PDF",
//             status: "Published",
//             href: pdfHref("CIRP", "Form-G.pdf"),
//           },
//           {
//             id: "cirp-10",
//             title: "List-of-Creditors-and-COC-as-on-25.06.2024",
//             meta: "CIRP · PDF",
//             status: "Published",
//             href: pdfHref("CIRP", "List-of-Creditors-and-COC-as-on-25.06.2024.pdf"),
//           },
//           {
//             id: "cirp-9",
//             title: "List-of-creditors-and-COC-as-on-16.04.2024",
//             meta: "CIRP · PDF",
//             status: "Published",
//             href: pdfHref("CIRP", "List-of-creditors-and-COC-as-on-16.04.2024.pdf"),
//           },
//           {
//             id: "cirp-11",
//             title: "Updated-List-of-Creditor",
//             meta: "CIRP · PDF",
//             status: "Published",
//             href: pdfHref("CIRP", "Updated-List-of-Creditor.pdf"),
//           },
//         ],
//         folders: [],
//       },
//     ],
//   },

//   resources: {
//     title: "Investor resources",
//     subtitle:
//       "ISR forms, nomination forms, and shareholder service requests.",
//     notice:
//       "Downloadable investor forms and shareholder service documents.",
//     folders: [
//       {
//         id: "investor-resources-folder",
//         slug: "investor-resources",
//         title: "INVERSTOR RESOURCES",
//         files: [
//           {
//             id: "ir-1",
//             title: "Form_ISR_5",
//             meta: "Investor Form · PDF",
//             status: "Published",
//             href: pdfHref("INVERSTOR RESOURCES", "Form_ISR_5.pdf"),
//           },
//           {
//             id: "ir-2",
//             title: "Form_ISR-1_REQUEST_FOR_REGISTERING_PAN__KYC_DETAILS_OR_CHANGES__UPDATION",
//             meta: "Investor Form · PDF",
//             status: "Published",
//             href: pdfHref("INVERSTOR RESOURCES", "Form_ISR-1_REQUEST_FOR_REGISTERING_PAN__KYC_DETAILS_OR_CHANGES__UPDATION.pdf"),
//           },
//           {
//             id: "ir-3",
//             title: "Form_ISR-2_Confirmation_of_Signature_of_securities_holder_by_the_Banker",
//             meta: "Investor Form · PDF",
//             status: "Published",
//             href: pdfHref("INVERSTOR RESOURCES", "Form_ISR-2_Confirmation_of_Signature_of_securities_holder_by_the_Banker.pdf"),
//           },
//           {
//             id: "ir-4",
//             title: "Form_ISR-3_Declaration_Form_for_Opting-out_of_Nomination",
//             meta: "Investor Form · PDF",
//             status: "Published",
//             href: pdfHref("INVERSTOR RESOURCES", "Form_ISR-3_Declaration_Form_for_Opting-out_of_Nomination.pdf"),
//           },
//           {
//             id: "ir-5",
//             title: "Form_ISR-4_Duplicate_and_other_serices_in_demat",
//             meta: "Investor Form · PDF",
//             status: "Published",
//             href: pdfHref("INVERSTOR RESOURCES", "Form_ISR-4_Duplicate_and_other_serices_in_demat.pdf"),
//           },
//           {
//             id: "ir-6",
//             title: "Form_No._SH-13_Nomination_Form",
//             meta: "Investor Form · PDF",
//             status: "Published",
//             href: pdfHref("INVERSTOR RESOURCES", "Form_No._SH-13_Nomination_Form.pdf"),
//           },
//           {
//             id: "ir-7",
//             title: "Form_No._SH-14_Cancellation_or_Variation_of_Nomination",
//             meta: "Investor Form · PDF",
//             status: "Published",
//             href: pdfHref("INVERSTOR RESOURCES", "Form_No._SH-14_Cancellation_or_Variation_of_Nomination.pdf"),
//           },
//         ],
//         folders: [],
//       },
//     ],
//   },
// };




// =====================================changes=======================================================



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
  { id: "annual", label: "Annual Reports & Annual Returns" },
  { id: "financial", label: "Financial Results" },
  { id: "filings", label: "Exchange & Disclosures" },
  { id: "cirp", label: "CIRP" },
  { id: "resources", label: "Investor Resources" },
];

export const panels = {
  annual: {
    // Heading chhota rakha hai: folders ke naam (Annual Report / Annual Return /
    // Secretarial Compliance Report) neeche already dikh rahe hain, wo yahan repeat nahi
    title: "Annual filings",
    subtitle: "Yearly reports and statutory filings published for shareholders.",
    notice:
      "Click a folder to browse its documents or click any PDF to open it.",
    folders: [
      {
        id: "annual-report",
        slug: "annual-report",
        title: "ANNUAL REPORT",
        subtitle: "Published for shareholders every financial year.",
        files: [],
        folders: [],
      },
      {
        id: "annual-return",
        slug: "annual-return",
        title: "ANNUAL RETURN",
        subtitle: "Year-wise filings with the Registrar of Companies.",
        files: [],
        folders: [],
      },
      {
        id: "annual-secretarial-compliance-report",
        slug: "annual-secretarial-compliance-report",
        title: "ANNUAL SECRETARIAL COMPLIANCE REPORT",
        subtitle: "Filed under Regulation 24A, FY 2020-21 onwards.",
        files: [
          {
            id: "ascr-25-26",
            title: "FY 2025-26",
            meta: "Reg. 24A · PDF",
            status: "Published",
            href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2025-26.pdf"),
          },
          {
            id: "ascr-24-25",
            title: "FY 2024-25",
            meta: "Reg. 24A · PDF",
            status: "Published",
            href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2024-25.pdf"),
          },
          {
            id: "ascr-23-24",
            title: "FY 2023-24",
            meta: "Reg. 24A · PDF",
            status: "Published",
            href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2023-24.pdf"),
          },
          {
            id: "ascr-22-23",
            title: "FY 2022-23",
            meta: "Reg. 24A · PDF",
            status: "Published",
            href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2022-23.pdf"),
          },
          {
            id: "ascr-21-22",
            title: "FY 2021-22",
            meta: "Reg. 24A · PDF",
            status: "Published",
            href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2021-22.pdf"),
          },
          {
            id: "ascr-20-21",
            title: "FY 2020-21",
            meta: "Reg. 24A · PDF",
            status: "Published",
            href: pdfHref("ANNUAL SECRETARIAL COMPALINCE REPORT", "ANNUAL SECRETARIAL COMPLIANCE REPORT REG 24A FY 2020-21.pdf"),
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
            id: "fy-2026-27",
            slug: "fy-2026-27",
            title: "FY 2026-27",
            files: [
              {
                id: "fr-2627-1",
                title: "UNAUDITED FINANCIAL RESULTS UNDER CIRP-JUNE 30,2026",
                meta: "FY 2026-27 · PDF",
                status: "Published",
                href: pdfHref("FINANCIAL RESULTS/FY 2026-27", "UNAUDITED FINANCIAL RESULTS UNDER CIRP-JUNE 30,2026.pdf"),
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
      "Open nested folders (such as STOCK EXCHANGE INFORMATION -> FY 2026-27 -> JULY TO SEPTEMBER 2026) to view quarter-wise PDFs.",
    folders: [
      {
        id: "stock-exchange-information",
        slug: "stock-exchange-information",
        title: "STOCK EXCHANGE INFORMATION",
        subtitle: "Stock exchange intimations, compliances, and disclosures.",
        files: [],
        folders: [
          {
            id: "sei-fy-2026-27",
            slug: "fy-2026-27",
            title: "FY 2026-27",
            files: [],
            folders: [
              {
                id: "jan-mar-2027",
                slug: "january-to-march-2027",
                title: "JANUARY TO MARCH 2027",
                files: [],
                folders: [],
              },
              {
                id: "oct-dec-2026",
                slug: "october-to-december-2026",
                title: "OCTOBER TO DECEMBER 2026",
                files: [
                  {
                    id: "od26-4",
                    title: "Updation of Corporate Information December 2026",
                    meta: "Oct - Dec 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/OCTOBER TO DECEMBER 2026", "Updation of Corporate Information December 2026.pdf"),
                  },
                  {
                    id: "od26-2",
                    title: "OUTCOME OF THE BOARD MEETING 29.10.2026",
                    meta: "Oct - Dec 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/OCTOBER TO DECEMBER 2026", "OUTCOME OF THE BOARD MEETING 29.10.2026.pdf"),
                  },
                  {
                    id: "od26-1",
                    title: "CERTIFICATE UNDER REG 74(5) 08.10.2026",
                    meta: "Oct - Dec 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/OCTOBER TO DECEMBER 2026", "CERTIFICATE UNDER REG 74(5) 08.10.2026.pdf"),
                  },
                  {
                    id: "od26-3",
                    title: "TRADING WINDOW CLOSURE 01.10.2026",
                    meta: "Oct - Dec 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/OCTOBER TO DECEMBER 2026", "TRADING WINDOW CLOSURE 01.10.2026.pdf"),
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
                    id: "js26-8",
                    title: "INTIMATION UNDER REG 30 CHANGE IN MANAGEMENT 25.09.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "INTIMATION UNDER REG 30 CHANG IN MANAGMENT 25.09.2026.pdf"),
                  },
                  {
                    id: "js26-11",
                    title: "OUTCOME OF THE BOARD MEETING 24.09.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "OUTCOME OF THE BAORD MEETING 24.09.2026.pdf"),
                  },
                  {
                    id: "js26-2",
                    title: "BOARD MEETING INTIMATION 24.09.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "BOARD MEETING INTIMATION 24.09.2026.pdf"),
                  },
                  {
                    id: "js26-4",
                    title: "CLARIFICATION LETTER 17.09.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "CLARIFICATION LETTER 17.09.2026.pdf"),
                  },
                  {
                    id: "js26-6",
                    title: "CLARIFICATION REGARDING ANNOUNCEMENT OF CHANGE IN DIRECTORATE AS PER REGULATION 30 11.09.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "CLARIFICATION REGARDING ANNOUNCEMENT OF CHANGE IN DIRECTORATE AS PER REGULATION 30 11.09.2026.pdf"),
                  },
                  {
                    id: "js26-7",
                    title: "INTIMATION UNDER REG 30 CHANGE IN MANAGEMENT 08.09.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "INTIMATION UNDER REG 30 CHANG IN MANAGMENT 08.09.2026.pdf"),
                  },
                  {
                    id: "js26-10",
                    title: "OUTCOME OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "OUTCOME OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026.pdf"),
                  },
                  {
                    id: "js26-12",
                    title: "PRIOR INTIMATION OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "PRIOR INTIMATION OF 1ST MEETING OF MONITORING COMMITTEE 24.08.2026.pdf"),
                  },
                  {
                    id: "js26-9",
                    title: "NEWSPAPER PUBLICATION 14.08.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "NEWSPAPER PUBLICATION 14.08.2026.pdf"),
                  },
                  {
                    id: "js26-5",
                    title: "CLARIFICATION PURSUANT TO SUBMISSION OF UNAUDITED FINANCIAL RESULT FOR THE QUARTER ENDED 30TH JUNE, 2026 11.08.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "CLARIFICATION PURSUANT TO SUBMISSION OF UNAUDITED FINANCIAL RESULT FOR THE QUARTER ENDED 30TH JUNE, 2026 11.08.2026.pdf"),
                  },
                  {
                    id: "js26-1",
                    title: "APPROVAL OF RESOLUTION PLAN BY TRIBUNAL 15.07.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "APPROVAL OF RESOLUTION PLAN BY TRIBUNAL 15.07.2026.pdf"),
                  },
                  {
                    id: "js26-3",
                    title: "CERTIFICATE UNDER REG 74(5) 15.07.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "CERTIFICATE UNDER REG 74(5) 15.07.2026.pdf"),
                  },
                  {
                    id: "js26-13",
                    title: "TRADING WINDOW CLOSURE 01.07.2026",
                    meta: "Jul - Sep 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/JULY TO SEPTEMBER 2026", "TRADING WINDOW CLOSURE 01.07.2026.pdf"),
                  },
                ],
                folders: [],
              },
              {
                id: "apr-jun-2026",
                slug: "april-to-june-2026",
                title: "APRIL TO JUNE 2026",
                files: [
                  {
                    id: "aj26-8",
                    title: "REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 08.06.2026",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "REG.24(A)-ANNUAL SECRETARIAL COMPLIANCE 08.06.2026.pdf"),
                  },
                  {
                    id: "aj26-7",
                    title: "NEWSPAPER PUBLICATION 02.06.2026",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "NEWSPAPER PUBLICATION 02.06.2026.pdf"),
                  },
                  {
                    id: "aj26-1",
                    title: "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR 2025-2026 29.05.2026",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "AUDITED FINANCIAL RESULT FOR THE FINANCIAL YEAR 2025-2026 29.05.2026.pdf"),
                  },
                  {
                    id: "aj26-6",
                    title: "CIRP OUTCOME OF MEETING OF COC 29.05.2026",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "CIRP OUTCOME OF MEETING OF COC 29.05.2026.pdf"),
                  },
                  {
                    id: "aj26-4",
                    title: "CIRP INTIMATION OF MEETING OF COC 28.05.2026",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "CIRP INTIMATION OF MEETING OF COC 28.05.2026.pdf"),
                  },
                  {
                    id: "aj26-5",
                    title: "CIRP OUTCOME OF MEETING OF COC 28.04.2026",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "CIRP OUTCOME OF MEETING OF COC 28.04.2026.pdf"),
                  },
                  {
                    id: "aj26-3",
                    title: "CIRP INTIMATION OF MEETING OF COC 24.04.2026",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "CIRP INTIMATION OF MEETING OF COC 24.04.2026.pdf"),
                  },
                  {
                    id: "aj26-2",
                    title: "CERTIFICATE UNDER REG 74(5) 15.04.2026",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "CERTIFICATE UNDER REG 74(5) 15.04.2026.pdf"),
                  },
                  {
                    id: "aj26-9",
                    title: "TRADING WINDOW CLOSURE 01.04.2026",
                    meta: "Apr - Jun 2026 · PDF",
                    status: "Published",
                    href: pdfHref("STOCK EXCHANGE INFOMATION/FY 2026-27/APRIL TO JUNE 2026", "TRADING WINDOW CLOSURE 01.04.2026.pdf"),
                  },
                ],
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
            id: "np-2",
            title: "NEWSPAPER PUBLICATION 14.08.2026",
            meta: "Newspaper Publication · PDF",
            status: "Published",
            href: pdfHref("NEWSPAPER PUBLICATION", "NEWSPAPER PUBLICATION 14.08.2026.pdf"),
          },
          {
            id: "np-1",
            title: "NEWSPAPER PUBLICATION 02.06.2026",
            meta: "Newspaper Publication · PDF",
            status: "Published",
            href: pdfHref("NEWSPAPER PUBLICATION", "NEWSPAPER PUBLICATION 02.06.2026.pdf"),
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
            title: "BOARD MEETING INTIMATION 24.09.2026",
            meta: "Board Meeting · PDF",
            status: "Published",
            href: pdfHref("NOTICE OF BOARD MEETING", "BOARD MEETING INTIMATION 24.09.2026.pdf"),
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
            id: "shp-4",
            title: "SHAREHOLDING PATTERN AS ON 30.09.2026",
            meta: "Shareholding Pattern · PDF",
            status: "Published",
            href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.09.2026.pdf"),
          },
          {
            id: "shp-2",
            title: "SHAREHOLDING PATTERN AS ON 30.06.2026",
            meta: "Shareholding Pattern · PDF",
            status: "Published",
            href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.06.2026.pdf"),
          },
          // {
          //   id: "shp-3",
          //   title: "SHAREHOLDING PATTERN AS ON 30.09.2025",
          //   meta: "Shareholding Pattern · PDF",
          //   status: "Published",
          //   href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.09.2025.pdf"),
          // },
          // {
          //   id: "shp-1",
          //   title: "SHAREHOLDING PATTERN AS ON 30.06.2025",
          //   meta: "Shareholding Pattern · PDF",
          //   status: "Published",
          //   href: pdfHref("SHP", "SHAREHOLDING PATTERN AS ON 30.06.2025.pdf"),
          // },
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
            title: "CTC order dt_09.07.2026",
            meta: "Order · PDF",
            status: "Published",
            href: pdfHref("", "CTC order dt_09.07.2026.pdf"),
          },
          {
            id: "gd-2",
            title: "MOA & AOA_ Jatalia",
            meta: "Charter Document · PDF",
            status: "Published",
            href: pdfHref("", "MOA & AOA_ Jatalia.pdf"),
          },
          {
            id: "gd-3",
            title: "Norfolk_Jatalia_Resolution_Plan_compressed",
            meta: "Resolution Plan · PDF",
            status: "Published",
            href: pdfHref("", "Norfolk_Jatalia_Resolution_Plan_compressed.pdf"),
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
    notice:
      "All CIRP related orders, EOIs, forms, and creditor lists.",
    folders: [
      {
        id: "cirp-folder",
        slug: "cirp",
        title: "CIRP",
        files: [
          {
            id: "cirp-1",
            title: "Appointment-of-RP_Order",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Appointment-of-RP_Order.pdf"),
          },
          {
            id: "cirp-2",
            title: "Commencement-of-C.I.R.P-Order 02.04.2024",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Commencement-of-C.I.R.P-Order 02.04.2024.pdf"),
          },
          {
            id: "cirp-3",
            title: "Detailed-Invitation-of-1st-EOI_Jatalia-Global",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Detailed-Invitation-of-1st-EOI_Jatalia-Global.pdf"),
          },
          {
            id: "cirp-4",
            title: "Detailed-Invitation-of-2nd-EOI-_Jatalia-Global",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Detailed-Invitation-of-2nd-EOI-_Jatalia-Global.pdf"),
          },
          {
            id: "cirp-5",
            title: "Detailed-Invitation-of-expression-of-Interest_Jatalia-Global",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Detailed-Invitation-of-expression-of-Interest_Jatalia-Global.pdf"),
          },
          {
            id: "cirp-6",
            title: "Form-A",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Form-A.pdf"),
          },
          {
            id: "cirp-7",
            title: "Form-G-2",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Form-G-2.pdf"),
          },
          {
            id: "cirp-8",
            title: "Form-G",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "Form-G.pdf"),
          },
          {
            id: "cirp-10",
            title: "List-of-Creditors-and-COC-as-on-25.06.2024",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "List-of-Creditors-and-COC-as-on-25.06.2024.pdf"),
          },
          {
            id: "cirp-9",
            title: "List-of-creditors-and-COC-as-on-16.04.2024",
            meta: "CIRP · PDF",
            status: "Published",
            href: pdfHref("CIRP", "List-of-creditors-and-COC-as-on-16.04.2024.pdf"),
          },
          {
            id: "cirp-11",
            title: "Updated-List-of-Creditor",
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
    notice:
      "Downloadable investor forms and shareholder service documents.",
    folders: [
      {
        id: "investor-resources-folder",
        slug: "investor-resources",
        title: "INVESTOR RESOURCES",
        files: [
          {
            id: "ir-1",
            title: "Form_ISR_5",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref("INVERSTOR RESOURCES", "Form_ISR_5.pdf"),
          },
          {
            id: "ir-2",
            title: "Form_ISR-1_REQUEST_FOR_REGISTERING_PAN__KYC_DETAILS_OR_CHANGES__UPDATION",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref("INVERSTOR RESOURCES", "Form_ISR-1_REQUEST_FOR_REGISTERING_PAN__KYC_DETAILS_OR_CHANGES__UPDATION.pdf"),
          },
          {
            id: "ir-3",
            title: "Form_ISR-2_Confirmation_of_Signature_of_securities_holder_by_the_Banker",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref("INVERSTOR RESOURCES", "Form_ISR-2_Confirmation_of_Signature_of_securities_holder_by_the_Banker.pdf"),
          },
          {
            id: "ir-4",
            title: "Form_ISR-3_Declaration_Form_for_Opting-out_of_Nomination",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref("INVERSTOR RESOURCES", "Form_ISR-3_Declaration_Form_for_Opting-out_of_Nomination.pdf"),
          },
          {
            id: "ir-5",
            title: "Form_ISR-4_Duplicate_and_other_services_in_demat",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref("INVERSTOR RESOURCES", "Form_ISR-4_Duplicate_and_other_serices_in_demat.pdf"),
          },
          {
            id: "ir-6",
            title: "Form_No._SH-13_Nomination_Form",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref("INVERSTOR RESOURCES", "Form_No._SH-13_Nomination_Form.pdf"),
          },
          {
            id: "ir-7",
            title: "Form_No._SH-14_Cancellation_or_Variation_of_Nomination",
            meta: "Investor Form · PDF",
            status: "Published",
            href: pdfHref("INVERSTOR RESOURCES", "Form_No._SH-14_Cancellation_or_Variation_of_Nomination.pdf"),
          },
        ],
        folders: [],
      },
    ],
  },
};