"use client";

import { useRef, useState } from "react";
import styles from "./Tabs.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  tabs,
  panels,
  DEFAULT_TAB,
  ITEM_META,
  ITEM_STATUS,
  FILE_TYPE,
  EMPTY_TEXT,
} from "./Data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Helpers: unique index-safe path traversal & recursive PDF count ---------- */
function countFolderFiles(folder) {
  if (!folder) return 0;
  const direct = Array.isArray(folder.files) ? folder.files.length : 0;
  const nested = Array.isArray(folder.folders)
    ? folder.folders.reduce(function (sum, sub) {
        return sum + countFolderFiles(sub);
      }, 0)
    : 0;
  return direct + nested;
}

/* pathIndices = [0, 1, 0] -> panel.folders[0].folders[1].folders[0] */
function resolvePathNodes(panel, pathIndices) {
  if (!panel || !Array.isArray(panel.folders) || !Array.isArray(pathIndices)) {
    return [];
  }

  let currentList = panel.folders;
  const resolved = [];

  for (let i = 0; i < pathIndices.length; i++) {
    const idx = pathIndices[i];
    if (typeof idx !== "number" || idx < 0 || idx >= currentList.length) {
      break;
    }
    const match = currentList[idx];
    resolved.push({ node: match, index: idx });
    currentList = Array.isArray(match.folders) ? match.folders : [];
  }

  return resolved;
}

/* ---------- Mask wrapper: heading neeche se upar slide hota hai ---------- */
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

const InvestorDocuments = function () {
  const root = useRef(null);
  const panelRef = useRef(null);
  const [activeTab, setActiveTab] = useState(DEFAULT_TAB);
  /* Har tab ka current folder index path array, e.g. [0, 1] */
  const [pathByTab, setPathByTab] = useState({});
  /* saare folder cards by default khule hain */
  const [closed, setClosed] = useState({});

  const panel = panels[activeTab];
  const currentPathIndices = pathByTab[activeTab] || [];
  const pathEntries = resolvePathNodes(panel, currentPathIndices);
  const activeSubFolder =
    pathEntries.length > 0 ? pathEntries[pathEntries.length - 1].node : null;

  const visibleFolders = activeSubFolder
    ? Array.isArray(activeSubFolder.folders)
      ? activeSubFolder.folders
      : []
    : panel && Array.isArray(panel.folders)
    ? panel.folders
    : [];

  const visibleFiles = activeSubFolder
    ? Array.isArray(activeSubFolder.files)
      ? activeSubFolder.files
      : []
    : [];

  function selectTab(tabId) {
    setActiveTab(tabId);
  }

  function enterFolderAtIndex(folderIndex, subIndex) {
    setPathByTab(function (prev) {
      const existing = Array.isArray(prev[activeTab]) ? prev[activeTab] : [];
      return {
        ...prev,
        [activeTab]: [...existing, folderIndex, subIndex],
      };
    });
  }

  function navigateToDepth(depth) {
    setPathByTab(function (prev) {
      const existing = Array.isArray(prev[activeTab]) ? prev[activeTab] : [];
      return {
        ...prev,
        [activeTab]: depth <= 0 ? [] : existing.slice(0, depth),
      };
    });
  }

  function toggleGroup(groupKey) {
    setClosed(function (prev) {
      return { ...prev, [groupKey]: !prev[groupKey] };
    });
  }

  /* Arrow keys se tabs change (accessibility) */
  function onTabKeyDown(e, index) {
    let next = null;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    selectTab(tabs[next].id);
    const btn = root.current?.querySelector('[data-tab="' + tabs[next].id + '"]');
    if (btn) btn.focus();
  }

  /* A. Tabs: sirf pehli baar scroll pe */
  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const tabsEl = root.current?.querySelector('[data-anim="tabs"]');
      if (!tabsEl) return;

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.fromTo(
          tabsEl,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power4.out",
            clearProps: "transform",
            scrollTrigger: { trigger: tabsEl, start: "top 90%", once: true },
          }
        );
      });

      return function () {
        mm.revert();
      };
    },
    { scope: root }
  );

  /* B. Panel content: tab ya path badalne pe clean animate (bina key remount conflict ke) */
  const pathSignature = currentPathIndices.join(".");

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const container = panelRef.current;
      if (!container) return;

      const lines = container.querySelectorAll('[data-anim="line"]');
      const fades = container.querySelectorAll('[data-anim="fade"]');

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        gsap.killTweensOf([lines, fades]);

        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        if (lines.length > 0) {
          tl.fromTo(
            lines,
            { yPercent: 115, rotate: 3, opacity: 1 },
            { yPercent: 0, rotate: 0, duration: 0.75, clearProps: "transform" },
            0
          );
        }
        if (fades.length > 0) {
          tl.fromTo(
            fades,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.04,
              clearProps: "transform,opacity",
            },
            lines.length > 0 ? 0.08 : 0
          );
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", function () {
        gsap.set([lines, fades], { clearProps: "all" });
      });

      return function () {
        mm.revert();
      };
    },
    {
      scope: panelRef,
      dependencies: [activeTab, pathSignature],
      revertOnUpdate: true,
    }
  );

  const panelKey = activeTab + "::" + pathSignature;

  return (
    <section
      ref={root}
      className={styles.section}
      id="investor-documents"
      aria-labelledby="investor-documents-heading"
    >
      <div className={styles.inner}>
        {/* ---------- Tabs ---------- */}
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Investor document categories"
          data-anim="tabs"
        >
          {tabs.map(function (tab, index) {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                id={"tab-" + tab.id}
                type="button"
                role="tab"
                data-tab={tab.id}
                aria-selected={isActive}
                aria-controls="investor-documents-panel"
                tabIndex={isActive ? 0 : -1}
                className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                onClick={function () {
                  selectTab(tab.id);
                }}
                onKeyDown={function (e) {
                  onTabKeyDown(e, index);
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ---------- Panel ---------- */}
        <div ref={panelRef}>
          <div
            key={panelKey}
            id="investor-documents-panel"
            role="tabpanel"
            aria-labelledby={"tab-" + activeTab}
            className={styles.panel}
          >
            {panel ? (
              <>
                <div className={styles.head}>
                  <h2 id="investor-documents-heading" className={styles.title}>
                    <span style={MASK}>
                      <span style={MASK_INNER} data-anim="line">
                        {activeSubFolder ? activeSubFolder.title : panel.title}
                      </span>
                    </span>
                  </h2>

                  <p className={styles.subtitle} data-anim="fade">
                    {activeSubFolder && activeSubFolder.subtitle
                      ? activeSubFolder.subtitle
                      : panel.subtitle}
                  </p>
                </div>

                {/* ---------- Dynamic Path / Breadcrumb Bar ---------- */}
                <nav
                  className={styles.pathBar}
                  aria-label="Folder path"
                  data-anim="fade"
                >
                  <button
                    type="button"
                    className={`${styles.pathBtn} ${
                      pathEntries.length === 0 ? styles.pathCurrent : ""
                    }`}
                    onClick={function () {
                      navigateToDepth(0);
                    }}
                  >
                    {panel.title}
                  </button>

                  {pathEntries.map(function (entry, idx) {
                    const isLast = idx === pathEntries.length - 1;
                    return (
                      <span
                        key={entry.node.id + "-" + entry.index + "-" + idx}
                        className={styles.pathSegment}
                      >
                        <span className={styles.pathSep} aria-hidden="true">
                          /
                        </span>
                        <button
                          type="button"
                          className={`${styles.pathBtn} ${
                            isLast ? styles.pathCurrent : ""
                          }`}
                          onClick={function () {
                            navigateToDepth(idx + 1);
                          }}
                        >
                          {entry.node.title}
                        </button>
                      </span>
                    );
                  })}
                </nav>

                {panel.notice && (
                  <p className={styles.notice} data-anim="fade">
                    {panel.notice}
                  </p>
                )}

                {/* ---------- Direct PDFs inside current nested folder ---------- */}
                {visibleFiles.length > 0 && (
                  <div className={styles.groups}>
                    <div className={styles.group} data-anim="fade">
                      <div className={styles.groupHead}>
                        <span className={styles.icon} aria-hidden="true" />
                        <span className={styles.groupTitle}>Documents</span>
                        <span className={styles.count}>
                          {visibleFiles.length} {FILE_TYPE}
                        </span>
                      </div>

                      <div className={`${styles.body} ${styles.bodyOpen}`}>
                        <ul className={styles.rows}>
                          {visibleFiles.map(function (item) {
                            const Tag = item.href ? "a" : "div";
                            return (
                              <li key={item.id} className={styles.rowItem}>
                                <Tag
                                  className={styles.row}
                                  {...(item.href
                                    ? {
                                        href: item.href,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                      }
                                    : {})}
                                >
                                  <span className={styles.badge} aria-hidden="true">
                                    {item.fileType || FILE_TYPE}
                                  </span>
                                  <span className={styles.rowText}>
                                    <span className={styles.rowTitle}>
                                      {item.title}
                                    </span>
                                    <span className={styles.rowMeta}>
                                      {item.meta || ITEM_META}
                                    </span>
                                  </span>
                                  <span className={styles.status}>
                                    {item.status || ITEM_STATUS}
                                  </span>
                                </Tag>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* ---------- Folders & Sub-folders ---------- */}
                {visibleFolders.length > 0 ? (
                  <div className={styles.groups}>
                    {visibleFolders.map(function (folder, folderIdx) {
                      const groupUniqueKey =
                        panelKey +
                        "::" +
                        (folder.id || folderIdx) +
                        "::" +
                        folderIdx;
                      const isOpen = !closed[groupUniqueKey];
                      const bodyId =
                        "group-body-" +
                        groupUniqueKey.replace(/[^a-zA-Z0-9_-]/g, "_");
                      const folderFiles = Array.isArray(folder.files)
                        ? folder.files
                        : [];
                      const subFolders = Array.isArray(folder.folders)
                        ? folder.folders
                        : [];
                      const totalDocs = countFolderFiles(folder);

                      return (
                        <div
                          key={groupUniqueKey}
                          className={styles.group}
                          data-anim="fade"
                        >
                          <button
                            type="button"
                            className={styles.groupHead}
                            aria-expanded={isOpen}
                            aria-controls={bodyId}
                            onClick={function () {
                              toggleGroup(groupUniqueKey);
                            }}
                          >
                            <span
                              className={`${styles.icon} ${
                                isOpen ? styles.iconOpen : ""
                              }`}
                              aria-hidden="true"
                            />
                            <span className={styles.groupTitle}>
                              {folder.title}
                            </span>
                            <span className={styles.count}>
                              {totalDocs} {FILE_TYPE}
                              {subFolders.length > 0
                                ? ` · ${subFolders.length} folder${
                                    subFolders.length > 1 ? "s" : ""
                                  }`
                                : ""}
                            </span>
                          </button>

                          <div
                            id={bodyId}
                            className={`${styles.body} ${
                              isOpen ? styles.bodyOpen : ""
                            }`}
                          >
                            <ul className={styles.rows}>
                              {subFolders.map(function (sub, subIdx) {
                                const subCount = countFolderFiles(sub);
                                return (
                                  <li
                                    key={(sub.id || subIdx) + "-" + subIdx}
                                    className={styles.rowItem}
                                  >
                                    <button
                                      type="button"
                                      className={`${styles.row} ${styles.folderRowBtn}`}
                                      onClick={function () {
                                        enterFolderAtIndex(folderIdx, subIdx);
                                      }}
                                    >
                                      <span
                                        className={styles.badge}
                                        aria-hidden="true"
                                      >
                                        DIR
                                      </span>
                                      <span className={styles.rowText}>
                                        <span className={styles.rowTitle}>
                                          {sub.title}
                                        </span>
                                        <span className={styles.rowMeta}>
                                          Sub-folder · {subCount} {FILE_TYPE}
                                        </span>
                                      </span>
                                      <span className={styles.status}>
                                        Open folder
                                      </span>
                                    </button>
                                  </li>
                                );
                              })}

                              {folderFiles.map(function (item) {
                                const Tag = item.href ? "a" : "div";
                                return (
                                  <li key={item.id} className={styles.rowItem}>
                                    <Tag
                                      className={styles.row}
                                      {...(item.href
                                        ? {
                                            href: item.href,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                          }
                                        : {})}
                                    >
                                      <span
                                        className={styles.badge}
                                        aria-hidden="true"
                                      >
                                        {item.fileType || FILE_TYPE}
                                      </span>
                                      <span className={styles.rowText}>
                                        <span className={styles.rowTitle}>
                                          {item.title}
                                        </span>
                                        <span className={styles.rowMeta}>
                                          {item.meta || ITEM_META}
                                        </span>
                                      </span>
                                      <span className={styles.status}>
                                        {item.status || ITEM_STATUS}
                                      </span>
                                    </Tag>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  visibleFiles.length === 0 && (
                    <p className={styles.empty}>{EMPTY_TEXT}</p>
                  )
                )}
              </>
            ) : (
              <p className={styles.empty}>{EMPTY_TEXT}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestorDocuments;