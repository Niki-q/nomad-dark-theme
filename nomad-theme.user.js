// ==UserScript==
// @name         Nomad Dark Theme
// @namespace    nikita.tools
// @version      1.5
// @author       Niki-q
// @description  Deep dark theme for HashiCorp Nomad UI (v1.8.x), matches Nomad Swagger Launcher
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  // Pure CSS, no DOM rewriting — survives Ember re-routing.
  // Palette matches Swagger Launcher: #12141a / #1d2129 / #25ba81.
  // #nsw-btn / #nsw-panel styles are left alone: they are set by ID and win over the theme's class-based rules.
  const css = `
/* ============================================================ */
/* Tokens                                                        */
/* ============================================================ */
:root {
  color-scheme: dark;

  /* backgrounds: 0 = deepest (code/terminal), 1 = page, 2 = cards, 3 = hover/raised */
  --nd-bg-0: #12141a;
  --nd-bg-1: #171a21;
  --nd-bg-2: #1d2129;
  --nd-bg-3: #262b36;
  --nd-bg-4: #2e3442;

  /* text: primary >= 7:1 on bg-1, secondary >= 4.5:1 */
  --nd-text:   #e8ebf1;
  --nd-text-2: #a8b0c0;
  --nd-text-3: #8a91a0;

  --nd-border:        #2c3140;
  --nd-border-strong: #3a3f4b;

  /* accent — muted nomad-green */
  --nd-accent:        #25ba81;
  --nd-accent-bright: #34d399;
  --nd-accent-dim:    #1d9268;
  --nd-accent-soft:   rgba(37, 186, 129, .13);

  /* statuses, retuned for the dark background */
  --nd-ok:        #2fce8e;
  --nd-ok-soft:   rgba(47, 206, 142, .14);
  --nd-warn:      #e6b450;
  --nd-warn-soft: rgba(230, 180, 80, .13);
  --nd-warn-bg:   #33290f;
  --nd-err:       #f16a6a;
  --nd-err-soft:  rgba(241, 106, 106, .13);
  --nd-err-bg:    #341a1c;
  --nd-info:      #62aaf3;
  --nd-info-soft: rgba(98, 170, 243, .13);

  --nd-shadow: 0 8px 24px rgba(0, 0, 0, .5);

  accent-color: var(--nd-accent);
}

/* ============================================================ */
/* HDS (Helios Design System) tokens → dark                      */
/* Nomad 1.8 renders part of the UI (Jobs list, badges,          */
/* dropdowns, pagination, forms) on HDS components driven by     */
/* these tokens. :root:root + !important beats original :root.   */
/* ============================================================ */
:root:root {
  /* pages and surfaces */
  --token-color-page-primary: var(--nd-bg-1) !important;
  --token-color-page-faint: var(--nd-bg-2) !important;
  --token-color-surface-primary: var(--nd-bg-1) !important;
  --token-color-surface-faint: var(--nd-bg-2) !important;
  --token-color-surface-strong: var(--nd-bg-3) !important;
  --token-color-surface-interactive: var(--nd-bg-2) !important;
  --token-color-surface-interactive-hover: var(--nd-bg-3) !important;
  --token-color-surface-interactive-active: var(--nd-bg-4) !important;
  --token-color-surface-interactive-disabled: #1a1e26 !important;

  /* text */
  --token-color-foreground-strong: #f2f4f8 !important;
  --token-color-foreground-primary: var(--nd-text) !important;
  --token-color-foreground-faint: var(--nd-text-2) !important;
  --token-color-foreground-disabled: #7a8194 !important;
  --token-color-foreground-high-contrast: #ffffff !important;

  /* action (blue HDS links/buttons) */
  --token-color-foreground-action: #62aaf3 !important;
  --token-color-foreground-action-hover: #7cb8f5 !important;
  --token-color-foreground-action-active: #8fc2f7 !important;
  --token-color-surface-action: rgba(98, 170, 243, .10) !important;
  --token-color-border-action: rgba(98, 170, 243, .38) !important;

  /* borders (black alpha in the original; dark bg needs light ones) */
  --token-color-border-primary: rgba(154, 163, 180, .22) !important;
  --token-color-border-faint: rgba(154, 163, 180, .12) !important;
  --token-color-border-strong: rgba(154, 163, 180, .42) !important;
  --token-color-palette-alpha-100: rgba(154, 163, 180, .12) !important;
  --token-color-palette-alpha-200: rgba(154, 163, 180, .22) !important;
  --token-color-palette-alpha-300: rgba(154, 163, 180, .42) !important;

  /* focus rings */
  --token-color-focus-action-internal: #4f9bef !important;
  --token-color-focus-action-external: #2e5788 !important;
  --token-color-focus-critical-internal: var(--nd-err) !important;
  --token-color-focus-critical-external: #6a2e30 !important;
  --token-focus-ring-action-box-shadow: inset 0 0 0 1px #4f9bef, 0 0 0 3px rgba(98, 170, 243, .35) !important;
  --token-focus-ring-critical-box-shadow: inset 0 0 0 1px #f16a6a, 0 0 0 3px rgba(241, 106, 106, .35) !important;

  /* status semantics on dark */
  --token-color-foreground-success: var(--nd-ok) !important;
  --token-color-foreground-success-on-surface: #57dba6 !important;
  --token-color-foreground-success-high-contrast: #d3fdeb !important;
  --token-color-surface-success: #16362b !important;
  --token-color-border-success: #235c44 !important;

  --token-color-foreground-warning: var(--nd-warn) !important;
  --token-color-foreground-warning-on-surface: #e9bd63 !important;
  --token-color-foreground-warning-high-contrast: #fbeabf !important;
  --token-color-surface-warning: var(--nd-warn-bg) !important;
  --token-color-border-warning: #5a4a1e !important;

  --token-color-foreground-critical: var(--nd-err) !important;
  --token-color-foreground-critical-on-surface: #f37d7d !important;
  --token-color-foreground-critical-high-contrast: #fbd4d4 !important;
  --token-color-surface-critical: var(--nd-err-bg) !important;
  --token-color-border-critical: #6a2e30 !important;

  --token-color-foreground-highlight: #c99cf5 !important;
  --token-color-foreground-highlight-on-surface: #cfa8f6 !important;
  --token-color-foreground-highlight-high-contrast: #ead2fe !important;
  --token-color-surface-highlight: #2a2138 !important;
  --token-color-border-highlight: #4a3a63 !important;

  /* branded nomad badges */
  --token-color-nomad-foreground: var(--nd-ok) !important;
  --token-color-nomad-surface: #143528 !important;
  --token-color-nomad-border: #1f5c42 !important;

  /* shadows: gray on white in the original — deep black on dark */
  --token-elevation-low-box-shadow: 0 1px 1px rgba(0,0,0,.3), 0 2px 2px rgba(0,0,0,.25) !important;
  --token-elevation-mid-box-shadow: 0 2px 3px rgba(0,0,0,.35), 0 8px 16px -10px rgba(0,0,0,.5) !important;
  --token-elevation-high-box-shadow: 0 2px 3px rgba(0,0,0,.4), 0 16px 16px -10px rgba(0,0,0,.5) !important;
  --token-elevation-higher-box-shadow: 0 2px 3px rgba(0,0,0,.4), 0 12px 28px rgba(0,0,0,.6) !important;
  --token-elevation-overlay-box-shadow: 0 0 0 1px var(--nd-border-strong), 0 12px 24px rgba(0,0,0,.6) !important;
  --token-elevation-inset-box-shadow: inset 0 1px 2px 1px rgba(0,0,0,.35) !important;
  --token-surface-inset-box-shadow: inset 0 0 0 1px var(--nd-border-strong), inset 0 1px 2px 1px rgba(0,0,0,.35) !important;
  --token-surface-base-box-shadow: 0 0 0 1px var(--nd-border) !important;
  --token-surface-low-box-shadow: 0 0 0 1px var(--nd-border), 0 1px 1px rgba(0,0,0,.25), 0 2px 2px rgba(0,0,0,.2) !important;
  --token-surface-mid-box-shadow: 0 0 0 1px var(--nd-border), 0 2px 3px rgba(0,0,0,.3), 0 8px 16px -10px rgba(0,0,0,.45) !important;
  --token-surface-high-box-shadow: 0 0 0 1px var(--nd-border-strong), 0 2px 3px rgba(0,0,0,.35), 0 16px 16px -10px rgba(0,0,0,.5) !important;
  --token-surface-higher-box-shadow: 0 0 0 1px var(--nd-border-strong), 0 2px 3px rgba(0,0,0,.35), 0 12px 28px rgba(0,0,0,.55) !important;
  --token-surface-overlay-box-shadow: 0 0 0 1px var(--nd-border-strong), 0 2px 3px rgba(0,0,0,.4), 0 12px 24px rgba(0,0,0,.6) !important;

  /* HDS forms */
  --token-form-control-base-foreground-value-color: var(--nd-text) !important;
  --token-form-control-base-foreground-placeholder-color: var(--nd-text-3) !important;
  --token-form-control-base-surface-color-default: var(--nd-bg-0) !important;
  --token-form-control-base-surface-color-hover: #1a1e26 !important;
  --token-form-control-base-border-color-default: #454c5c !important;
  --token-form-control-base-border-color-hover: #58607285 !important;
  --token-form-control-checked-foreground-color: #ffffff !important;
  --token-form-control-checked-surface-color-default: var(--nd-accent-dim) !important;
  --token-form-control-checked-surface-color-hover: var(--nd-accent) !important;
  --token-form-control-checked-border-color-default: var(--nd-accent-dim) !important;
  --token-form-control-checked-border-color-hover: var(--nd-accent) !important;
  --token-form-control-invalid-border-color-default: var(--nd-err) !important;
  --token-form-control-invalid-border-color-hover: #f58c8c !important;
  --token-form-control-readonly-foreground-color: var(--nd-text-2) !important;
  --token-form-control-readonly-surface-color: var(--nd-bg-2) !important;
  --token-form-control-readonly-border-color: rgba(154, 163, 180, .12) !important;
  --token-form-control-disabled-foreground-color: #7a8194 !important;
  --token-form-control-disabled-surface-color: #1a1e26 !important;
  --token-form-control-disabled-border-color: rgba(154, 163, 180, .22) !important;
  --token-form-label-color: var(--nd-text) !important;
  --token-form-legend-color: var(--nd-text) !important;
  --token-form-helper-text-color: var(--nd-text-2) !important;
  --token-form-indicator-optional-color: var(--nd-text-3) !important;
  --token-form-error-color: var(--nd-err) !important;
  --token-form-toggle-base-surface-color-default: var(--nd-bg-3) !important;

  /* form icons (data-url SVG): same paths, but light fill */
  --token-form-select-background-image-data-url: url("data:image/svg+xml,%3Csvg viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M8.55 2.24a.75.75 0 0 0-1.1 0L4.2 5.74a.75.75 0 1 0 1.1 1.02L8 3.852l2.7 2.908a.75.75 0 1 0 1.1-1.02l-3.25-3.5Zm-1.1 11.52a.75.75 0 0 0 1.1 0l3.25-3.5a.75.75 0 1 0-1.1-1.02L8 12.148 5.3 9.24a.75.75 0 0 0-1.1 1.02l3.25 3.5Z' fill='%23A8B0C0'/%3E%3C/svg%3E") !important;
  --token-form-text-input-background-image-data-url-search: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3e%3cg fill='%23A8B0C0'%3e%3cpath d='M7.25 2a5.25 5.25 0 103.144 9.455l2.326 2.325a.75.75 0 101.06-1.06l-2.325-2.326A5.25 5.25 0 007.25 2zM3.5 7.25a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0z' fill-rule='evenodd' clip-rule='evenodd'/%3e%3c/g%3e%3c/svg%3e") !important;
  --token-form-text-input-background-image-data-url-search-cancel: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.78 4.28a.75.75 0 00-1.06-1.06L8 6.94 4.28 3.22a.75.75 0 00-1.06 1.06L6.94 8l-3.72 3.72a.75.75 0 101.06 1.06L8 9.06l3.72 3.72a.75.75 0 101.06-1.06L9.06 8l3.72-3.72z' fill='%23A8B0C0'/%3e%3c/svg%3e") !important;
  --token-form-text-input-background-image-data-url-date: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M11.5.75a.75.75 0 00-1.5 0V1H6V.75a.75.75 0 00-1.5 0V1H3.25A2.25 2.25 0 001 3.25v9.5A2.25 2.25 0 003.25 15h9.5A2.25 2.25 0 0015 12.75v-9.5A2.25 2.25 0 0012.75 1H11.5V.75zm-7 2.5V2.5H3.25a.75.75 0 00-.75.75V5h11V3.25a.75.75 0 00-.75-.75H11.5v.75a.75.75 0 01-1.5 0V2.5H6v.75a.75.75 0 01-1.5 0zm9 3.25h-11v6.25c0 .414.336.75.75.75h9.5a.75.75 0 00.75-.75V6.5z' fill-rule='evenodd' clip-rule='evenodd' fill='%23A8B0C0'/%3e%3c/svg%3e") !important;
  --token-form-text-input-background-image-data-url-time: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3e%3cg fill='%23A8B0C0'%3e%3cpath d='M8.5 3.75a.75.75 0 00-1.5 0V8c0 .284.16.544.415.67l2.5 1.25a.75.75 0 10.67-1.34L8.5 7.535V3.75z'/%3e%3cpath d='M8 0a8 8 0 100 16A8 8 0 008 0zM1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0z' fill-rule='evenodd' clip-rule='evenodd'/%3e%3c/g%3e%3c/svg%3e") !important;
}

/* HDS primary buttons (Run Job etc.): bright blue in the original,
   align with the theme's green accent, like Bulma .button.is-primary */
.hds-button--color-primary {
  background: var(--nd-accent-dim) !important;
  border-color: var(--nd-accent-dim) !important;
  color: #ffffff !important;
}
.hds-button--color-primary:hover,
.hds-button--color-primary:focus {
  background: var(--nd-accent) !important;
  border-color: var(--nd-accent) !important;
  color: #ffffff !important;
}

/* ============================================================ */
/* Base                                                          */
/* ============================================================ */
html, body {
  background: var(--nd-bg-1) !important;
  color: var(--nd-text) !important;
}

.section,
.page-layout,
.page-body,
.hero,
.hero-body {
  background: var(--nd-bg-1) !important;
  color: var(--nd-text) !important;
}

.title, .subtitle,
h1, h2, h3, h4, h5, h6,
strong, .label {
  color: var(--nd-text) !important;
}

.is-faded, .is-light-text, .subtitle {
  color: var(--nd-text-2) !important;
}

a { color: var(--nd-accent); }
a:hover { color: var(--nd-accent-bright); }
/* Nomad hardcodes .is-primary links to near-black (#0a0a0a) */
a.is-primary, .table a, .table a.is-primary {
  color: var(--nd-accent) !important;
}
a.is-primary:hover, .table a:hover {
  color: var(--nd-accent-bright) !important;
}
/* sortable table headers — links inside th (#7a7a7a in the original,
   on hover Nomad paints the link background #e8e8e8) */
.table th a, .table th a.is-primary,
th.is-selectable a {
  color: var(--nd-text-2) !important;
}
.table th a:hover,
th.is-selectable a:hover,
th.is-selectable:hover a {
  color: var(--nd-text) !important;
  background: var(--nd-bg-4) !important;
}

hr { background: var(--nd-border) !important; }

::selection {
  background: var(--nd-accent-dim);
  color: #ffffff;
}

:focus-visible {
  outline: 2px solid var(--nd-accent) !important;
  outline-offset: 1px;
}

/* Scrollbars.
   IMPORTANT: the track gets a solid color — with transparent, Chrome
   draws the root scrollbar on the browser's white canvas and it stays light. */
* {
  scrollbar-width: thin;
  scrollbar-color: #434b5c var(--nd-bg-1);
}
::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-track { background: var(--nd-bg-1); }
::-webkit-scrollbar-thumb {
  background: #434b5c;
  border-radius: 5px;
  border: 2px solid var(--nd-bg-1);
}
::-webkit-scrollbar-thumb:hover { background: #525b6e; }
::-webkit-scrollbar-corner { background: var(--nd-bg-1); }

/* ============================================================ */
/* Top navbar                                                    */
/* ============================================================ */
.navbar,
.navbar.is-primary,
.navbar.is-popped {
  background: var(--nd-bg-0) !important;
  border-bottom: 1px solid var(--nd-border) !important;
  box-shadow: none !important;
}
.navbar .navbar-item,
.navbar .navbar-link {
  color: var(--nd-text-2) !important;
  background: transparent !important;
}
.navbar .navbar-item:hover,
.navbar .navbar-item.is-active {
  color: var(--nd-text) !important;
  background: var(--nd-bg-2) !important;
}
.navbar-dropdown {
  background: var(--nd-bg-2) !important;
  border: 1px solid var(--nd-border-strong) !important;
  box-shadow: var(--nd-shadow) !important;
}

/* ============================================================ */
/* Left gutter menu                                              */
/* ============================================================ */
.gutter,
.page-column.is-left {
  background: var(--nd-bg-2) !important;
  border-right: 1px solid var(--nd-border) !important;
}
.gutter .menu-label,
.menu-label {
  color: var(--nd-text-3) !important;
}
.gutter .menu-list a,
.menu-list a {
  color: var(--nd-text-2) !important;
}
.gutter .menu-list a:hover,
.menu-list a:hover {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text) !important;
}
.gutter .menu-list a.is-active,
.menu-list a.is-active {
  background: var(--nd-accent-soft) !important;
  color: var(--nd-accent-bright) !important;
}

/* ============================================================ */
/* Breadcrumbs                                                   */
/* ============================================================ */
.breadcrumb a { color: var(--nd-text-2) !important; }
.breadcrumb a:hover { color: var(--nd-accent) !important; }
.breadcrumb li.is-active a { color: var(--nd-text) !important; }
.breadcrumb li + li::before { color: var(--nd-text-3) !important; }

/* ============================================================ */
/* Tabs                                                          */
/* ============================================================ */
.tabs { background: transparent !important; }
.tabs ul { border-bottom-color: var(--nd-border) !important; }
.tabs a {
  color: var(--nd-text-2) !important;
  border-bottom-color: transparent !important;
}
.tabs a:hover {
  color: var(--nd-text) !important;
  border-bottom-color: var(--nd-border-strong) !important;
}
.tabs li.is-active a {
  color: var(--nd-accent-bright) !important;
  border-bottom-color: var(--nd-accent) !important;
}

/* ============================================================ */
/* Tables                                                        */
/* ============================================================ */
.table {
  background: transparent !important;
  color: var(--nd-text) !important;
}
.table thead th,
.table thead td {
  background: var(--nd-bg-2) !important;
  color: var(--nd-text-2) !important;
  border-color: var(--nd-border) !important;
}
.table td, .table th {
  border-color: var(--nd-border) !important;
  color: var(--nd-text) !important;
}
.table tbody tr {
  background: transparent !important;
}
.table.is-striped tbody tr:nth-child(even) {
  background: rgba(255, 255, 255, .02) !important;
}
.table tbody tr:hover,
.table.is-hoverable tbody tr:hover,
.table tr.is-interactive:hover {
  background: var(--nd-bg-3) !important;
}
.table tr.is-active,
.table tr.is-selected {
  background: var(--nd-accent-soft) !important;
  color: var(--nd-text) !important;
}
.table a { color: var(--nd-accent); }
.table a:hover { color: var(--nd-accent-bright); }

/* sort arrows / interactive headers */
.table th.is-selectable:hover { background: var(--nd-bg-3) !important; }

/* task sub-rows (Show Tasks: task-name + View Logs): td with hardcoded #f9f9f9 */
.task-sub-row td,
tr.task-sub-row > td {
  background: var(--nd-bg-2) !important;
}
.task-sub-row:hover td { background: var(--nd-bg-3) !important; }
.task-sub-row .logs-sidebar-trigger {
  background: transparent !important;
  color: var(--nd-text-2) !important;
}
.task-sub-row .logs-sidebar-trigger:hover {
  background: var(--nd-bg-4) !important;
  color: var(--nd-text) !important;
}

/* table footer with "1–N of M" pagination: hardcoded #f4f4f4 */
.table-foot {
  background: var(--nd-bg-2) !important;
  color: var(--nd-text-2) !important;
  border-color: var(--nd-border) !important;
}

/* HDS tables (Jobs list): Nomad hardcodes the th color #353535 */
.hds-table__th {
  color: var(--nd-text-2) !important;
}
.hds-table__thead .hds-table__th,
.hds-table__thead .hds-table__tr {
  background: var(--nd-bg-2) !important;
}
.hds-table__td { color: var(--nd-text) !important; }

/* cluster name badge in the navbar: hardcoded yellow/black in the original */
.navbar .custom-label,
.navbar-brand .custom-label {
  background: var(--nd-warn-soft) !important;
  color: var(--nd-warn) !important;
  border: 1px solid #5a4a1e !important;
}

/* ============================================================ */
/* Boxed sections (cards)                                        */
/* ============================================================ */
.boxed-section { border-color: var(--nd-border) !important; }
.boxed-section-head {
  background: var(--nd-bg-2) !important;
  color: var(--nd-text) !important;
  border-color: var(--nd-border) !important;
}
.boxed-section-body,
.boxed-section-foot {
  background: var(--nd-bg-1) !important;
  color: var(--nd-text) !important;
  border-color: var(--nd-border) !important;
}
.boxed-section.is-warning .boxed-section-head {
  background: var(--nd-warn-bg) !important;
  color: var(--nd-warn) !important;
}
.boxed-section.is-danger .boxed-section-head {
  background: var(--nd-err-bg) !important;
  color: var(--nd-err) !important;
}
.boxed-section.is-info .boxed-section-head {
  background: rgba(98, 170, 243, .12) !important;
  color: var(--nd-info) !important;
}

.card, .box {
  background: var(--nd-bg-2) !important;
  color: var(--nd-text) !important;
  border: 1px solid var(--nd-border) !important;
  box-shadow: none !important;
}

/* ============================================================ */
/* Toolbar / filters above tables                                */
/* ============================================================ */
.toolbar { background: transparent !important; }

/* ============================================================ */
/* Buttons                                                       */
/* ============================================================ */
.button {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text) !important;
  border-color: var(--nd-border-strong) !important;
}
.button:hover {
  background: var(--nd-bg-4) !important;
  border-color: #4a5162 !important;
  color: var(--nd-text) !important;
}
.button:focus:not(:active) { box-shadow: 0 0 0 2px var(--nd-accent-soft) !important; }

.button.is-primary {
  background: var(--nd-accent-dim) !important;
  border-color: var(--nd-accent-dim) !important;
  color: #ffffff !important;
}
.button.is-primary:hover {
  background: var(--nd-accent) !important;
  border-color: var(--nd-accent) !important;
}
.button.is-danger {
  background: #a83a3a !important;
  border-color: #a83a3a !important;
  color: #ffffff !important;
}
.button.is-danger:hover { background: #c04848 !important; }
.button.is-danger.is-outlined {
  background: transparent !important;
  border-color: var(--nd-err) !important;
  color: var(--nd-err) !important;
}
.button.is-warning {
  background: var(--nd-warn-bg) !important;
  border-color: #5a4a1e !important;
  color: var(--nd-warn) !important;
}
.button.is-light, .button.is-white, .button.is-text {
  background: transparent !important;
  border-color: var(--nd-border-strong) !important;
  color: var(--nd-text-2) !important;
}
.button.is-light:hover, .button.is-white:hover, .button.is-text:hover {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text) !important;
}
.button.is-outlined {
  background: transparent !important;
  color: var(--nd-text-2) !important;
}
.button.is-primary.is-outlined {
  border-color: var(--nd-accent) !important;
  color: var(--nd-accent) !important;
}
.button.is-primary.is-outlined:hover {
  background: var(--nd-accent-soft) !important;
}
.button[disabled], .button.is-disabled {
  background: var(--nd-bg-2) !important;
  border-color: var(--nd-border) !important;
  color: var(--nd-text-3) !important;
  opacity: .6 !important;
}

/* two-step buttons (Stop/Purge etc.) */
.two-step-button .button { margin-left: 2px; }

/* ============================================================ */
/* Inputs / forms                                                */
/* ============================================================ */
.input, .textarea, .select select,
.search-box .input {
  background: var(--nd-bg-0) !important;
  border-color: var(--nd-border-strong) !important;
  color: var(--nd-text) !important;
  box-shadow: none !important;
}
.input::placeholder, .textarea::placeholder {
  color: var(--nd-text-3) !important;
  opacity: 1;
}
.input:hover, .textarea:hover, .select select:hover {
  border-color: #4a5162 !important;
}
.input:focus, .textarea:focus, .select select:focus {
  border-color: var(--nd-accent) !important;
  box-shadow: 0 0 0 2px var(--nd-accent-soft) !important;
}
.select:not(.is-multiple):not(.is-loading)::after {
  border-color: var(--nd-text-3) !important;
}
.label, .field .label { color: var(--nd-text-2) !important; }
.help { color: var(--nd-text-3) !important; }
.checkbox, .radio { color: var(--nd-text-2) !important; }
.checkbox:hover, .radio:hover { color: var(--nd-text) !important; }

/* ============================================================ */
/* Dropdowns (Bulma + ember-basic-dropdown + ember-power-select) */
/* ============================================================ */
.dropdown-content,
.ember-basic-dropdown-content,
.ember-power-select-dropdown {
  background: var(--nd-bg-2) !important;
  border: 1px solid var(--nd-border-strong) !important;
  box-shadow: var(--nd-shadow) !important;
  color: var(--nd-text) !important;
}
.dropdown-item,
.dropdown-content a.dropdown-item {
  color: var(--nd-text-2) !important;
}
.dropdown-item:hover,
.dropdown-content a.dropdown-item:hover {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text) !important;
}
.dropdown-item.is-active {
  background: var(--nd-accent-soft) !important;
  color: var(--nd-accent-bright) !important;
}
.dropdown-divider { background: var(--nd-border) !important; }

/* facet filters above tables (Status / Client / Task Group ...):
   hardcoded #f9f9f9 in the original */
.ember-basic-dropdown-trigger.dropdown-trigger {
  background: var(--nd-bg-3) !important;
  border-color: var(--nd-border-strong) !important;
  color: var(--nd-text) !important;
}
.ember-basic-dropdown-trigger.dropdown-trigger:hover {
  background: var(--nd-bg-4) !important;
}
.dropdown-trigger-label { color: var(--nd-text) !important; }

.ember-power-select-trigger {
  background: var(--nd-bg-0) !important;
  border-color: var(--nd-border-strong) !important;
  color: var(--nd-text) !important;
}
.ember-power-select-trigger:focus,
.ember-power-select-trigger--active {
  border-color: var(--nd-accent) !important;
  box-shadow: 0 0 0 2px var(--nd-accent-soft) !important;
}
.ember-power-select-placeholder { color: var(--nd-text-3) !important; }
.ember-power-select-status-icon { border-top-color: var(--nd-text-3) !important; }
.ember-power-select-search { background: var(--nd-bg-2) !important; }
.ember-power-select-search-input {
  background: var(--nd-bg-0) !important;
  border-color: var(--nd-border-strong) !important;
  color: var(--nd-text) !important;
}
.ember-power-select-options {
  background: transparent !important; /* app CSS paints the ul white */
  color: var(--nd-text) !important;
}
.ember-power-select-option {
  background: transparent !important;
  color: var(--nd-text-2) !important;
}
.ember-power-select-option[aria-current="true"] {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text) !important;
}
.ember-power-select-option[aria-selected="true"] {
  background: var(--nd-accent-soft) !important;
  color: var(--nd-accent-bright) !important;
}
.ember-power-select-group-name { color: var(--nd-text-3) !important; }
.ember-power-select-multiple-option {
  background: var(--nd-bg-3) !important;
  border-color: var(--nd-border-strong) !important;
  color: var(--nd-text) !important;
}

/* ============================================================ */
/* Tags / badges / statuses                                      */
/* ============================================================ */
.tag {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text-2) !important;
}
.tag.is-hollow {
  background: transparent !important;
  border: 1px solid var(--nd-border-strong) !important;
  color: var(--nd-text-2) !important;
}
.tag.is-primary,
.tag.is-success,
.tag.is-running,
.tag.running,
.tag.is-healthy {
  background: var(--nd-ok-soft) !important;
  color: var(--nd-ok) !important;
}
.tag.is-warning,
.tag.is-pending,
.tag.pending,
.tag.is-degraded {
  background: var(--nd-warn-soft) !important;
  color: var(--nd-warn) !important;
}
.tag.is-danger,
.tag.is-failed,
.tag.failed,
.tag.dead,
.tag.is-dead {
  background: var(--nd-err-soft) !important;
  color: var(--nd-err) !important;
}
.tag.is-info,
.tag.complete,
.tag.is-complete {
  background: var(--nd-info-soft) !important;
  color: var(--nd-info) !important;
}
.tag.is-light, .tag.is-white {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text-2) !important;
}

/* colored status dots (color swatch / status light) */
.color-swatch.running,  .node-status-light.ready    { background: var(--nd-ok) !important; }
.color-swatch.pending,  .node-status-light.initializing { background: var(--nd-warn) !important; }
.color-swatch.failed,   .color-swatch.dead,
.node-status-light.down { background: var(--nd-err) !important; }
/* white "complete" swatch is unreadable on dark — blue, like .tag.complete */
.color-swatch.complete { background: var(--nd-info) !important; }
.color-swatch.lost     { background: var(--nd-err) !important; }
.color-swatch.queued   { background: var(--nd-text-3) !important; }

/* ============================================================ */
/* Notifications / warning banners / toasts                      */
/* ============================================================ */
.notification {
  background: var(--nd-bg-2) !important;
  color: var(--nd-text) !important;
  border: 1px solid var(--nd-border-strong) !important;
}
.notification.is-warning {
  background: var(--nd-warn-bg) !important;
  border-color: #5a4a1e !important;
  color: #e8cf8f !important;
}
.notification.is-warning .title,
.notification.is-warning strong { color: var(--nd-warn) !important; }
.notification.is-danger {
  background: var(--nd-err-bg) !important;
  border-color: #6a2e30 !important;
  color: #f0a3a3 !important;
}
.notification.is-danger .title,
.notification.is-danger strong { color: var(--nd-err) !important; }
.notification.is-success,
.notification.is-primary {
  background: rgba(37, 186, 129, .1) !important;
  border-color: var(--nd-accent-dim) !important;
  color: var(--nd-ok) !important;
}
.notification.is-info {
  background: rgba(98, 170, 243, .1) !important;
  border-color: #2e5788 !important;
  color: #a8ccf5 !important;
}

.message { background: var(--nd-bg-2) !important; }
.message-body {
  background: var(--nd-bg-2) !important;
  color: var(--nd-text) !important;
  border-color: var(--nd-border-strong) !important;
}
.message.is-warning .message-body {
  background: var(--nd-warn-bg) !important;
  color: #e8cf8f !important;
  border-color: var(--nd-warn) !important;
}
.message.is-danger .message-body {
  background: var(--nd-err-bg) !important;
  color: #f0a3a3 !important;
  border-color: var(--nd-err) !important;
}

/* flash / toast notifications */
.flash-message {
  border: 1px solid var(--nd-border-strong) !important;
  box-shadow: var(--nd-shadow) !important;
}
.flash-message.alert-success { background: #16362b !important; color: var(--nd-ok) !important; }
.flash-message.alert-error   { background: var(--nd-err-bg) !important; color: var(--nd-err) !important; }
.flash-message.alert-warning { background: var(--nd-warn-bg) !important; color: var(--nd-warn) !important; }
.flash-message.alert-info    { background: var(--nd-bg-2) !important; color: var(--nd-text) !important; }

/* ============================================================ */
/* Pagination                                                    */
/* ============================================================ */
.pagination-link, .pagination-previous, .pagination-next {
  background: var(--nd-bg-2) !important;
  border-color: var(--nd-border-strong) !important;
  color: var(--nd-text-2) !important;
}
.pagination-link:hover, .pagination-previous:hover, .pagination-next:hover {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text) !important;
}
.pagination-link.is-current {
  background: var(--nd-accent-dim) !important;
  border-color: var(--nd-accent-dim) !important;
  color: #ffffff !important;
}
.pagination-link[disabled], .pagination-previous[disabled], .pagination-next[disabled] {
  background: var(--nd-bg-2) !important;
  color: var(--nd-text-3) !important;
  opacity: .5 !important;
}
.pagination-ellipsis { color: var(--nd-text-3) !important; }

/* ============================================================ */
/* Modals                                                        */
/* ============================================================ */
.modal-background { background: rgba(8, 9, 12, .75) !important; }
.modal-card-head, .modal-card-foot {
  background: var(--nd-bg-2) !important;
  border-color: var(--nd-border) !important;
}
.modal-card-title { color: var(--nd-text) !important; }
.modal-card-body {
  background: var(--nd-bg-1) !important;
  color: var(--nd-text) !important;
}
.modal-content .box { background: var(--nd-bg-2) !important; }
.delete, .modal-close { background: rgba(255, 255, 255, .15) !important; }
.delete:hover, .modal-close:hover { background: rgba(255, 255, 255, .3) !important; }

/* ============================================================ */
/* Tooltips                                                      */
/* ============================================================ */
.tooltip::after,
.tooltip[aria-label]::after,
.tooltip:hover::after,
[data-tooltip]::after {
  background: var(--nd-bg-4) !important;
  color: var(--nd-text) !important;
  border: 1px solid var(--nd-border-strong) !important;
  box-shadow: var(--nd-shadow) !important;
}
.tooltip::before,
.tooltip[aria-label]::before,
.tooltip:hover::before {
  border-top-color: var(--nd-bg-4) !important;
}

/* chart tooltips (usually a div on top of the svg) */
.chart-tooltip, .tooltip-inner {
  background: var(--nd-bg-4) !important;
  color: var(--nd-text) !important;
  border: 1px solid var(--nd-border-strong) !important;
}

/* ============================================================ */
/* Code / logs / terminal                                        */
/* ============================================================ */
pre, code {
  background: var(--nd-bg-0) !important;
  color: var(--nd-text) !important;
}
code { color: var(--nd-accent-bright) !important; }
pre code { color: var(--nd-text) !important; }

/* allocation logs window */
.cli-window {
  background: #0d0f13 !important;
  color: #d5dae3 !important;
  border: 1px solid var(--nd-border) !important;
}
.cli-window pre, .cli-window code {
  background: transparent !important;
  color: inherit !important;
}

/* xterm (exec) — native background is already dark, just align it slightly */
.xterm-viewport { background-color: #0d0f13 !important; }

/* ============================================================ */
/* CodeMirror (Run Job editor, job spec view)                    */
/* ============================================================ */
.CodeMirror {
  background: var(--nd-bg-0) !important;
  color: var(--nd-text) !important;
  border: 1px solid var(--nd-border) !important;
}
.CodeMirror-gutters {
  background: var(--nd-bg-2) !important;
  border-right: 1px solid var(--nd-border) !important;
}
.CodeMirror-linenumber { color: var(--nd-text-3) !important; }
.CodeMirror-cursor { border-left-color: var(--nd-text) !important; }
.CodeMirror-selected { background: rgba(37, 186, 129, .18) !important; }
.CodeMirror-focused .CodeMirror-selected { background: rgba(37, 186, 129, .22) !important; }
.CodeMirror-activeline-background { background: rgba(255, 255, 255, .04) !important; }
.CodeMirror-matchingbracket {
  color: var(--nd-accent-bright) !important;
  background: var(--nd-accent-soft) !important;
  text-decoration: none !important;
}

.cm-s-default .cm-keyword,  .CodeMirror .cm-keyword  { color: #6cb6ff !important; }
.cm-s-default .cm-atom,     .CodeMirror .cm-atom     { color: #d2a8ff !important; }
.cm-s-default .cm-number,   .CodeMirror .cm-number   { color: #e0a56b !important; }
.cm-s-default .cm-def,      .CodeMirror .cm-def      { color: #7fd7a4 !important; }
.cm-s-default .cm-variable, .CodeMirror .cm-variable { color: var(--nd-text) !important; }
.cm-s-default .cm-variable-2, .CodeMirror .cm-variable-2 { color: #9ecbff !important; }
.cm-s-default .cm-property, .CodeMirror .cm-property { color: #9ecbff !important; }
.cm-s-default .cm-operator, .CodeMirror .cm-operator { color: var(--nd-text-2) !important; }
.cm-s-default .cm-comment,  .CodeMirror .cm-comment  { color: #6a7385 !important; font-style: italic; }
.cm-s-default .cm-string,   .CodeMirror .cm-string   { color: #7fd7a4 !important; }
.cm-s-default .cm-string-2, .CodeMirror .cm-string-2 { color: #7fd7a4 !important; }
.cm-s-default .cm-meta,     .CodeMirror .cm-meta     { color: var(--nd-text-2) !important; }
.cm-s-default .cm-builtin,  .CodeMirror .cm-builtin  { color: #d2a8ff !important; }
.cm-s-default .cm-tag,      .CodeMirror .cm-tag      { color: #7fd7a4 !important; }
.cm-s-default .cm-attribute,.CodeMirror .cm-attribute{ color: #9ecbff !important; }
.cm-s-default .cm-error,    .CodeMirror .cm-error    { color: var(--nd-err) !important; }

/* JSON viewer (read-only) */
.json-viewer { background: var(--nd-bg-0) !important; color: var(--nd-text) !important; }

/* ============================================================ */
/* Charts (SVG line charts, gauges, distribution bars)           */
/* ============================================================ */
.chart .axis text,
.chart text,
svg .axis text {
  fill: var(--nd-text-3) !important;
}
.chart .axis path,
.chart .axis line,
svg .axis path,
svg .axis line {
  stroke: var(--nd-border-strong) !important;
}
.chart .gridlines path,
.chart .gridlines line {
  stroke: var(--nd-border) !important;
}

/* chart canvas background — usually a transparent svg on a white card;
   cards are already recolored, so only touch explicit backdrops */
.chart .canvas rect.background,
.chart rect.chart-background {
  fill: var(--nd-bg-1) !important;
}

/* distribution stripes (allocation summary / distribution bar) */
.distribution-bar .background { fill: var(--nd-bg-3) !important; }

/* Resource Utilization cards (CPU/Memory): hardcoded #f9f9f9 */
.primary-metric {
  background: var(--nd-bg-2) !important;
  border: 1px solid var(--nd-border) !important;
}
.primary-metric .title { color: var(--nd-text-2) !important; }

/* ============================================================ */
/* Topology view                                                 */
/* ============================================================ */
.topo-viz { color: var(--nd-text) !important; }
.topo-viz text { fill: var(--nd-text-2) !important; }
/* node plate: hardcoded #f4f4f4; M/C metric track: #e8e8e8 */
.topo-viz .node-background {
  fill: var(--nd-bg-2) !important;
  stroke: var(--nd-border) !important;
}
.topo-viz .node-background.is-selected,
.topo-viz .node-background.is-active {
  fill: var(--nd-bg-3) !important;
  stroke: var(--nd-accent-dim) !important;
}
.topo-viz .dimension-background {
  fill: var(--nd-bg-4) !important;
}

/* ============================================================ */
/* Progress bars / metrics                                       */
/* ============================================================ */
.progress { background: var(--nd-bg-3) !important; }
.progress::-webkit-progress-bar { background: var(--nd-bg-3) !important; }
.progress.is-primary::-webkit-progress-value { background: var(--nd-accent) !important; }
.progress.is-danger::-webkit-progress-value { background: var(--nd-err) !important; }
.progress.is-warning::-webkit-progress-value { background: var(--nd-warn) !important; }
.progress.is-info::-webkit-progress-value { background: var(--nd-info) !important; }
.progress.is-success::-webkit-progress-value { background: var(--nd-ok) !important; }

/* inline CPU/RAM bars in table rows: lighter track + bright fill,
   otherwise they are invisible on dark rows */
.inline-chart { background: transparent !important; }
.inline-chart .progress,
.inline-chart .progress::-webkit-progress-bar {
  background: #3a4152 !important;
}
.inline-chart .progress.is-info::-webkit-progress-value   { background: #6cb2f7 !important; }
.inline-chart .progress.is-danger::-webkit-progress-value { background: #f47a7a !important; }
.inline-chart .progress.is-warning::-webkit-progress-value{ background: #eec066 !important; }
.inline-chart .progress.is-primary::-webkit-progress-value,
.inline-chart .progress.is-success::-webkit-progress-value{ background: var(--nd-ok) !important; }
.inline-chart .progress::-moz-progress-bar { background: #6cb2f7 !important; }

/* toggles (Eligible, Show Tasks, Word Wrap): hardcoded blue #1563ff */
.toggle .toggler { background: var(--nd-bg-4) !important; }
.toggle.is-active .toggler { background: var(--nd-accent-dim) !important; }
.toggle.is-disabled .toggler { opacity: .55; }

/* ============================================================ */
/* Global search (Jump to)                                       */
/* ============================================================ */
.global-search-container .ember-power-select-trigger {
  background: var(--nd-bg-2) !important;
  border-color: var(--nd-border-strong) !important;
  color: var(--nd-text-2) !important;
}
.global-search-dropdown,
.global-search-container .ember-power-select-dropdown {
  background: var(--nd-bg-2) !important;
  border-color: var(--nd-border-strong) !important;
}

/* ============================================================ */
/* Accordions / list panels                                      */
/* ============================================================ */
.accordion .accordion-head,
.accordion-head {
  background: var(--nd-bg-2) !important;
  color: var(--nd-text) !important;
  border-color: var(--nd-border) !important;
}
.accordion .accordion-body,
.accordion-body {
  background: var(--nd-bg-1) !important;
  color: var(--nd-text) !important;
  border-color: var(--nd-border) !important;
}

/* ============================================================ */
/* Misc                                                          */
/* ============================================================ */
.empty-message {
  background: var(--nd-bg-2) !important; /* hardcoded #f4f4f4 */
  border: 1px solid var(--nd-border) !important;
}
/* empty states of HDS pages ("No jobs" on /jobs etc.): hardcoded #f4f4f4 */
.hds-application-state {
  background: var(--nd-bg-2) !important;
  border: 1px solid var(--nd-border) !important;
  border-radius: 6px;
  color: var(--nd-text) !important;
}
.hds-application-state__title { color: var(--nd-text) !important; }
.hds-application-state__body,
.hds-application-state__error-code { color: var(--nd-text-2) !important; }
.empty-message, .empty-message-body { color: var(--nd-text-2) !important; }
.empty-message-headline { color: var(--nd-text) !important; }

/* Evaluations side panel + Related Evaluations graph: hardcoded white/#f5f5f5 */
.sidebar,
.sidebar.evaluations-sidebar {
  background: var(--nd-bg-1) !important;
  color: var(--nd-text) !important;
  border-left: 1px solid var(--nd-border-strong) !important;
  box-shadow: -8px 0 24px rgba(0, 0, 0, .45) !important;
}
.related-evaluation {
  background: var(--nd-bg-2) !important;
  border-color: var(--nd-border-strong) !important;
  color: var(--nd-text) !important;
}
.related-evaluation.is-active {
  background: var(--nd-accent-soft) !important;
  border-color: var(--nd-accent-dim) !important;
}

/* error page (Not Authorized / 404): hardcoded #f4f4f4 */
.error-container {
  background: var(--nd-bg-1) !important;
  color: var(--nd-text) !important;
}
.error-container hr { background: var(--nd-border) !important; }

.loading-spinner { border-color: var(--nd-border-strong) !important; border-top-color: var(--nd-accent) !important; }

.copy-button .button { background: transparent !important; border: none !important; }

kbd {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text) !important;
  border: 1px solid var(--nd-border-strong) !important;
  box-shadow: none !important;
}

/* Keyboard Shortcuts modal: section with hardcoded white */
section.keyboard-shortcuts {
  background: var(--nd-bg-2) !important;
  color: var(--nd-text) !important;
}
section.keyboard-shortcuts footer {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text-2) !important;
}
.keyboard-shortcuts .shortcut,
.keyboard-shortcuts [class*="key"] {
  background: var(--nd-bg-4) !important;
  color: var(--nd-text) !important;
  border-color: var(--nd-border-strong) !important;
}
/* rebind strip buttons (classless button with hardcoded #eee) */
section.keyboard-shortcuts button {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text) !important;
  border-color: var(--nd-border-strong) !important;
}

/* small counter badges in menus/tabs */
.badge, .tag.is-rounded {
  background: var(--nd-bg-3) !important;
  color: var(--nd-text-2) !important;
}
`;

  // The script matches all sites but only themes Nomad UI.
  // Nomad is detected via the Ember meta <meta name="nomad-ui/config/environment">.
  // On our own domains (*.p10e.io) the theme is applied instantly at document-start
  // (no white flash); elsewhere — as soon as the meta appears in head during
  // parsing (which happens before body is painted, so no flash either).
  const isNomad = () => !!document.querySelector('meta[name="nomad-ui/config/environment"]');
  const inject = () => {
    if (document.getElementById('nomad-dark-theme')) return;
    const style = document.createElement('style');
    style.id = 'nomad-dark-theme';
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  };
  const remove = () => {
    const el = document.getElementById('nomad-dark-theme');
    if (el) el.remove();
  };

  if (/\.p10e\.io$/.test(location.hostname)) {
    inject(); // own domain: apply right away; the safety check removes it on non-Nomad services
    const verify = () => { if (!isNomad()) remove(); };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', verify, { once: true });
    } else {
      verify();
    }
  } else if (isNomad()) {
    inject();
  } else {
    // foreign domain: wait for the Nomad meta as the document is parsed
    const mo = new MutationObserver(() => {
      if (isNomad()) { inject(); mo.disconnect(); }
      else if (document.body) mo.disconnect(); // head parsed, no meta — not Nomad
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', () => {
      mo.disconnect();
      if (isNomad()) inject();
    }, { once: true });
  }
})();
