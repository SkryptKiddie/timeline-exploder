const fileInput = document.getElementById("fileInput");
const appShell = document.querySelector(".app-shell");
const fileDropOverlay = document.getElementById("fileDropOverlay");
const dataTable = document.getElementById("dataTable");
const tableScroll = document.querySelector(".table-scroll");
const tableZone = document.getElementById("tableZone");
const fileTabs = document.getElementById("fileTabs");
const rowCount = document.getElementById("rowCount");
const columnCount = document.getElementById("columnCount");
const globalSearchInput = document.getElementById("globalSearchInput");
const advancedSearchToggleBtn = document.getElementById("advancedSearchToggleBtn");
const columnChartToggleBtn = document.getElementById("columnChartToggleBtn");
const advancedSearchWrap = document.getElementById("advancedSearchWrap");
const advancedSearchInput = document.getElementById("advancedSearchInput");
const advancedSearchRunBtn = document.getElementById("advancedSearchRunBtn");
const advancedSearchClearBtn = document.getElementById("advancedSearchClearBtn");
const groupByZone = document.getElementById("groupByZone");
const groupByHint = document.getElementById("groupByHint");
const groupByLabel = document.getElementById("groupByLabel");
const groupByList = document.getElementById("groupByList");
const clearGroupByBtn = document.getElementById("clearGroupByBtn");
const sqliteTableWrap = document.getElementById("sqliteTableWrap");
const sqliteTableSelect = document.getElementById("sqliteTableSelect");
const statusNode = document.getElementById("status");
const loadingSpinner = document.getElementById("loadingSpinner");
const loadingProgressWrap = document.getElementById("loadingProgressWrap");
const loadingProgressBar = document.getElementById("loadingProgressBar");
const loadingProgressText = document.getElementById("loadingProgressText");
const openFileBtn = document.getElementById("openFileBtn");
const copySelectedBtn = document.getElementById("copySelectedBtn");
const copyVisibleBtn = document.getElementById("copyVisibleBtn");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const fileMenuBtn = document.getElementById("fileMenuBtn");
const fileMenu = document.getElementById("fileMenu");
const optionsMenuBtn = document.getElementById("optionsMenuBtn");
const optionsMenu = document.getElementById("optionsMenu");
const helpBtn = document.getElementById("helpBtn");
const helpOverlay = document.getElementById("helpOverlay");
const helpCloseBtn = document.getElementById("helpCloseBtn");
const cellOverlay = document.getElementById("cellOverlay");
const cellOverlayCloseBtn = document.getElementById("cellOverlayCloseBtn");
const cellOverlayTitle = document.getElementById("cellOverlayTitle");
const cellOverlayMeta = document.getElementById("cellOverlayMeta");
const cellOverlayValue = document.getElementById("cellOverlayValue");
const cellFontDecreaseBtn = document.getElementById("cellFontDecreaseBtn");
const cellFontIncreaseBtn = document.getElementById("cellFontIncreaseBtn");
const cellFontSizeInput = document.getElementById("cellFontSizeInput");
const cellFontSizeValue = document.getElementById("cellFontSizeValue");
const cellOverlaySyntaxHint = document.getElementById("cellOverlaySyntaxHint");
const openFileMenuItem = document.getElementById("openFileMenuItem");
const closeFileMenuItem = document.getElementById("closeFileMenuItem");
const closeAllTabsMenuItem = document.getElementById("closeAllTabsMenuItem");
const closeOtherTabsMenuItem = document.getElementById("closeOtherTabsMenuItem");
const firstRowHeaderMenuItem = document.getElementById("firstRowHeaderMenuItem");
const wordWrapMenuItem = document.getElementById("wordWrapMenuItem");
const focusCellMenuItem = document.getElementById("focusCellMenuItem");
const lineNumberVisibleMenuItem = document.getElementById("lineNumberVisibleMenuItem");
const themeMenuItem = document.getElementById("themeMenuItem");
const timeWindowMenuItem = document.getElementById("timeWindowMenuItem");
const timeWindowColumnMenu = document.getElementById("timeWindowColumnMenu");
const timeWindowEnabledMenuItem = document.getElementById("timeWindowEnabledMenuItem");
const timeWindowFieldMenu = document.getElementById("timeWindowFieldMenu");
const clearFiltersMenuItem = document.getElementById("clearFiltersMenuItem");
const copySelectedMenuItem = document.getElementById("copySelectedMenuItem");
const copySelectedHtmlMenuItem = document.getElementById("copySelectedHtmlMenuItem");
const copyVisibleMenuItem = document.getElementById("copyVisibleMenuItem");
const copyVisibleHtmlMenuItem = document.getElementById("copyVisibleHtmlMenuItem");
const hideEmptyColsMenuItem = document.getElementById("hideEmptyColsMenuItem");
const virtualizedRenderMenuItem = document.getElementById("virtualizedRenderMenuItem");
const shannonEntropyMenuItem = document.getElementById("shannonEntropyMenuItem");
const findWrap = document.getElementById("findWrap");
const findInput = document.getElementById("findInput");
const findPrevBtn = document.getElementById("findPrevBtn");
const findNextBtn = document.getElementById("findNextBtn");
const findCount = document.getElementById("findCount");
const timeWindowWrap = document.getElementById("timeWindowWrap");
const timeWindowColumnLabel = document.getElementById("timeWindowColumnLabel");
const timeWindowStartInput = document.getElementById("timeWindowStartInput");
const timeWindowEndInput = document.getElementById("timeWindowEndInput");
const timeWindowClearBtn = document.getElementById("timeWindowClearBtn");
const columnContextMenu = document.getElementById("columnContextMenu");
const contextMenuPin = document.getElementById("contextMenuPin");
const contextMenuUnpin = document.getElementById("contextMenuUnpin");
const contextMenuStats = document.getElementById("contextMenuStats");
const contextMenuColorRows = document.getElementById("contextMenuColorRows");
const contextMenuClearRowColor = document.getElementById("contextMenuClearRowColor");
const contextMenuHide = document.getElementById("contextMenuHide");
const fieldContextMenu = document.getElementById("fieldContextMenu");
const fieldMenuViewRow = document.getElementById("fieldMenuViewRow");
const fieldMenuCopySelectedHtml = document.getElementById("fieldMenuCopySelectedHtml");
const fieldMenuCopyCellsHtml = document.getElementById("fieldMenuCopyCellsHtml");
const fieldMenuCopyValue = document.getElementById("fieldMenuCopyValue");
const fieldMenuCopyCell = document.getElementById("fieldMenuCopyCell");
const fieldMenuFilterEquals = document.getElementById("fieldMenuFilterEquals");
const fieldMenuFilterNotEquals = document.getElementById("fieldMenuFilterNotEquals");
const fieldMenuVirusTotal = document.getElementById("fieldMenuVirusTotal");
const rowDetailsOverlay = document.getElementById("rowDetailsOverlay");
const rowDetailsCloseBtn = document.getElementById("rowDetailsCloseBtn");
const rowDetailsTitle = document.getElementById("rowDetailsTitle");
const rowDetailsMeta = document.getElementById("rowDetailsMeta");
const rowDetailsLog = document.getElementById("rowDetailsLog");
const rowDetailsPanel = document.querySelector(".row-details-panel");
const rowDetailsResizeHandle = document.getElementById("rowDetailsResizeHandle");
const rowFontDecreaseBtn = document.getElementById("rowFontDecreaseBtn");
const rowFontIncreaseBtn = document.getElementById("rowFontIncreaseBtn");
const rowFontSizeInput = document.getElementById("rowFontSizeInput");
const rowFontSizeValue = document.getElementById("rowFontSizeValue");
const rowDetailsCopyBtn = document.getElementById("rowDetailsCopyBtn");
const dataProfilePane = document.getElementById("dataProfilePane");
const dataProfileCloseBtn = document.getElementById("dataProfileCloseBtn");
const dataProfileTitle = document.getElementById("dataProfileTitle");
const dataProfileRowCount = document.getElementById("dataProfileRowCount");
const dataProfileTimeRange = document.getElementById("dataProfileTimeRange");
const dataProfileActivity = document.getElementById("dataProfileActivity");
const dataProfileActivityTitle = document.getElementById("dataProfileActivityTitle");
const dataProfileActivityResizeHandle = document.getElementById("dataProfileActivityResizeHandle");
const dataProfileActivityField = document.getElementById("dataProfileActivityField");
const dataProfileActivityOperation = document.getElementById("dataProfileActivityOperation");
const dataProfileActivityValue = document.getElementById("dataProfileActivityValue");
const dataProfileActivityInterval = document.getElementById("dataProfileActivityInterval");
const dataProfileActivityTimezone = document.getElementById("dataProfileActivityTimezone");
const dataProfileActivityWarning = document.getElementById("dataProfileActivityWarning");
const dataProfileActivitySummary = document.getElementById("dataProfileActivitySummary");
const dataProfileActivityZoomLabel = document.getElementById("dataProfileActivityZoomLabel");
const dataProfileActivityResetZoom = document.getElementById("dataProfileActivityResetZoom");
const dataProfileActivityChart = document.getElementById("dataProfileActivityChart");
const dataProfileActivitySelection = document.getElementById("dataProfileActivitySelection");
const dataProfileActivityAxis = document.getElementById("dataProfileActivityAxis");
const dataProfileActivityLegend = document.getElementById("dataProfileActivityLegend");
const dataProfileActivityTooltip = document.getElementById("dataProfileActivityTooltip");
const dataProfileActivityTooltipTime = document.getElementById("dataProfileActivityTooltipTime");
const dataProfileActivityTooltipTotal = document.getElementById("dataProfileActivityTooltipTotal");
const dataProfileActivityTooltipValues = document.getElementById("dataProfileActivityTooltipValues");
const dataProfileActivityTooltipHint = document.getElementById("dataProfileActivityTooltipHint");
const dataProfileSearch = document.getElementById("dataProfileSearch");
const dataProfileColumnList = document.getElementById("dataProfileColumnList");
const dataProfileColumnTitle = document.getElementById("dataProfileColumnTitle");
const dataProfileColumnMeta = document.getElementById("dataProfileColumnMeta");
const dataProfileTopValues = document.getElementById("dataProfileTopValues");
const columnStatsOverlay = document.getElementById("columnStatsOverlay");
const columnStatsCloseBtn = document.getElementById("columnStatsCloseBtn");
const columnStatsTitle = document.getElementById("columnStatsTitle");
const columnStatsMeta = document.getElementById("columnStatsMeta");
const columnStatsTotalRows = document.getElementById("columnStatsTotalRows");
const columnStatsVisibleRows = document.getElementById("columnStatsVisibleRows");
const columnStatsEmptyValues = document.getElementById("columnStatsEmptyValues");
const columnStatsDistinctValues = document.getElementById("columnStatsDistinctValues");
const columnStatsNumericValues = document.getElementById("columnStatsNumericValues");
const columnStatsAvgLength = document.getElementById("columnStatsAvgLength");
const columnStatsMinLength = document.getElementById("columnStatsMinLength");
const columnStatsMaxLength = document.getElementById("columnStatsMaxLength");
const columnStatsTopValues = document.getElementById("columnStatsTopValues");
const entropyOverlay = document.getElementById("entropyOverlay");
const entropyCloseBtn = document.getElementById("entropyCloseBtn");
const entropyAnalyzeBtn = document.getElementById("entropyAnalyzeBtn");
const entropyBlockSizeSelect = document.getElementById("entropyBlockSizeSelect");
const entropySummary = document.getElementById("entropySummary");
const entropyHeatmap = document.getElementById("entropyHeatmap");
const entropyDetail = document.getElementById("entropyDetail");

const state = {
  headers: [],
  rows: [],
  filteredRows: [],
  filters: {},
  globalSearch: "",
  advancedSearch: "",
  advancedSearchAst: null,
  advancedSearchError: "",
  selectedRowIds: new Set(),
  selectedCells: new Set(),
  cellSelectionAnchor: null,
  activeCell: null,
  columnWidths: {},
  rowNumberWidth: 72,
  sort: { header: null, direction: null }, // null | "asc" | "desc"
  firstRowIsHeader: true,
  showRowNumbers: true,
  theme: "material-light", // "light" | "dark"
  wordWrap: false,
  focusCell: false,
  hideEmptyCols: false,
  virtualizedRendering: false,
  findQuery: "",
  findMatches: [],
  findMatchLookup: new Set(),
  activeFindMatchIndex: -1,
  fileText: "",
  fileBuffer: null,
  fileName: "",
  fileType: "",
  sqliteTables: [],
  sqliteTableName: "",
  xlsxSheets: [],
  xlsxSheetName: "",
  datetimeHeaders: [],
  timeWindow: {
    enabled: false,
    column: "",
    start: "",
    end: ""
  },
  visibleRowIds: [],
  groupByColumns: [], // Ordered list of columns used for drill-down grouping
  expandedGroups: new Set(), // Track which group values are expanded
  pinnedColumns: [], // Ordered list of pinned column headers
  hiddenColumns: new Set(), // Set of hidden column headers
  rowColorByColumn: ""
};

const resizeState = {
  activeHeader: null,
  activeIndex: -1,
  startX: 0,
  startWidth: 0
};

const colDragState = {
  active: false,
  fromIndex: -1,
  toIndex: -1,
  ghostEl: null,
  insideDropZone: false,
  insideAdvancedSearch: false,
  indicatorEl: null,
  autoScrollRaf: null,
  lastClientX: 0
};

const groupDragState = {
  active: false,
  header: null,
  ghostEl: null,
  insideDropZone: false,
  insideAdvancedSearch: false,
  toIndex: -1,
  indicatorEl: null,
  autoScrollRaf: null,
  lastClientX: 0
};

const groupChipDragState = {
  active: false,
  fromIndex: -1,
  toIndex: -1
};

const columnContextState = {
  header: null,
  clientX: 0,
  clientY: 0
};

const fieldContextState = {
  header: null,
  rowId: null,
  value: "",
  clientX: 0,
  clientY: 0
};

const dataProfileState = {
  selectedHeader: "",
  columnProfiles: [],
  timestampHeader: "",
  activityLegendPage: 0,
  activityZoom: null,
  activityRange: null
};
const activityColumnData = new WeakMap();
let activeActivityTooltipColumn = null;
const activitySelectionState = { active: false, pointerId: null, startBucket: 0 };

const fileDropState = {
  dragDepth: 0
};

const rowDetailsResizeState = {
  active: false,
  startX: 0,
  startWidth: 0
};

const activityResizeState = {
  active: false,
  pointerId: null,
  startY: 0,
  startHeight: 0
};

const cellSelectionDragState = {
  active: false,
  anchor: null,
  moved: false,
  suppressClick: false
};

const tabsState = {
  tabs: [],
  activeTabId: null,
  nextTabId: 1
};

const tabDragState = {
  active: false,
  draggedTabId: null,
  draggedIndex: -1,
  targetIndex: -1,
  targetPosition: null
};

const sqliteSupport = window.timelineExploderSqliteSupport || null;
const xlsxSupport = window.timelineExploderXlsxSupport || null;

const RENDER_BATCH_SIZE = 350;
const RENDER_PROGRESS_MIN_ROWS = 1200;
const AUTO_VIRTUALIZE_THRESHOLD_BYTES = 1024 * 1024;
const AUTO_VIRTUALIZE_THRESHOLD_ROWS = 2000;
const AUTO_VIRTUALIZE_THRESHOLD_CELLS = 50000;
const ROW_NUMBER_VISIBILITY_STORAGE_KEY = "timelineExploderShowRowNumbers";
const FOCUS_CELL_STORAGE_KEY = "timelineExploderFocusCell";
const CELL_OVERLAY_FONT_MIN = 10;
const CELL_OVERLAY_FONT_MAX = 28;
const FILE_TAB_LABEL_MAX = 28;
const ADVANCED_FIELD_DRAG_MIME = "application/x-timeline-exploder-header";
const BLOCKED_UPLOAD_MIME_PREFIXES = ["image/", "video/", "audio/", "font/"];
const BLOCKED_UPLOAD_MIME_TYPES = new Set(["application/pdf", "application/zip", "application/x-zip-compressed", "application/x-rar-compressed", "application/x-7z-compressed"]);
let cellOverlayFontSize = 12;
let rowDetailsFontSize = 12;

const entropySupport = window.timelineExploderEntropy || null;
const entropyController = entropySupport && typeof entropySupport.createEntropyController === "function"
  ? entropySupport.createEntropyController({
    state,
    getVisibleHeaders,
    setStatus,
    closeAllMenus,
    hideColumnContextMenu,
    hideFieldContextMenu,
    closeHelpOverlay,
    closeCellOverlay,
    closeColumnStatsOverlay,
    overlay: entropyOverlay,
    closeBtn: entropyCloseBtn,
    analyzeBtn: entropyAnalyzeBtn,
    blockSizeSelect: entropyBlockSizeSelect,
    summaryNode: entropySummary,
    heatmapNode: entropyHeatmap,
    detailNode: entropyDetail
  })
  : null;

const renderState = {
  renderPassId: 0,
  rafId: null,
  resolvePendingBatch: null,
  pendingScrollRestore: null
};
let fileLoadVersion = 0;

const virtualState = {
  rowHeight: 28,
  overscan: 12,
  scrollRaf: null,
  scrollListenerAttached: false,
  lastRangeKey: "",
  mode: "",
  groupedItems: [],
  groupedHeaders: []
};

const FILTER_OPERATORS = [
  { value: "contains", label: "contains" },
  { value: "not_contains", label: "not contains" },
  { value: "equals", label: "equals" },
  { value: "not_equals", label: "not equals" },
  { value: "starts_with", label: "starts with" },
  { value: "regex", label: "regex" },
  { value: "is_empty", label: "is empty" },
  { value: "is_not_empty", label: "is not empty" }
];

function filterOperatorNeedsValue(operator) {
  return operator !== "is_empty" && operator !== "is_not_empty";
}

function shouldAutoVirtualize() {
  const rowCount = state.rows.length;
  return rowCount >= AUTO_VIRTUALIZE_THRESHOLD_ROWS
    || rowCount * state.headers.length >= AUTO_VIRTUALIZE_THRESHOLD_CELLS;
}

function normalizeFilterDefinition(filterDef) {
  if (typeof filterDef === "string") {
    return { operator: "contains", value: filterDef };
  }

  if (!filterDef || typeof filterDef !== "object") {
    return null;
  }

  const operator = typeof filterDef.operator === "string" ? filterDef.operator : "contains";
  const value = typeof filterDef.value === "string" ? filterDef.value : "";
  return { operator, value };
}

function createFilterOperatorSelect(header, selectedOperator) {
  const select = document.createElement("select");
  select.className = "filter-operator";
  select.dataset.header = header;

  FILTER_OPERATORS.forEach((op) => {
    const option = document.createElement("option");
    option.value = op.value;
    option.textContent = op.label;
    option.selected = op.value === selectedOperator;
    select.appendChild(option);
  });

  select.addEventListener("change", onFilterOperatorChange);
  return select;
}

function findFilterInputByHeader(header) {
  const inputs = Array.from(dataTable.querySelectorAll("input.filter-input"));
  return inputs.find((input) => input.dataset.header === header) || null;
}

function evaluateFilterRule(rawValue, filterDef) {
  const value = (rawValue || "").toString();
  const valueLower = value.toLowerCase();
  const filterValue = (filterDef.value || "").toLowerCase();

  switch (filterDef.operator) {
    case "contains":
      return valueLower.includes(filterValue);
    case "not_contains":
      return !valueLower.includes(filterValue);
    case "equals":
      return valueLower === filterValue;
    case "not_equals":
      return valueLower !== filterValue;
    case "starts_with":
      return valueLower.startsWith(filterValue);
    case "regex": {
      try {
        return new RegExp(filterDef.value, "i").test(value);
      } catch {
        return false;
      }
    }
    case "is_empty":
      return value.trim() === "";
    case "is_not_empty":
      return value.trim() !== "";
    default:
      return valueLower.includes(filterValue);
  }
}

function tokenizeAdvancedQuery(query) {
  const tokens = [];
  let index = 0;

  const pushWord = (value) => {
    if (!value) {
      return;
    }
    tokens.push({ type: "word", value });
  };

  while (index < query.length) {
    const char = query[index];

    if (/\s/.test(char)) {
      index += 1;
      continue;
    }

    if (char === "(") {
      tokens.push({ type: "lparen" });
      index += 1;
      continue;
    }

    if (char === ")") {
      tokens.push({ type: "rparen" });
      index += 1;
      continue;
    }

    if (char === ":" || char === "=" || char === "<" || char === ">" || char === "!") {
      const two = query.slice(index, index + 2);
      if (two === ">=" || two === "<=" || two === "!=") {
        tokens.push({ type: "comparator", value: two });
        index += 2;
        continue;
      }
      if (char === "!") {
        throw new Error("Unsupported operator '!'. Use '!=' for not-equal or NOT for negation.");
      }
      if (char === ":" || char === "=" || char === "<" || char === ">") {
        tokens.push({ type: "comparator", value: char });
        index += 1;
        continue;
      }
    }

    if (char === '"' || char === "'") {
      const quote = char;
      index += 1;
      let value = "";
      let escaped = false;
      while (index < query.length) {
        const nextChar = query[index];
        index += 1;
        if (escaped) {
          value += nextChar;
          escaped = false;
          continue;
        }
        if (nextChar === "\\") {
          escaped = true;
          continue;
        }
        if (nextChar === quote) {
          break;
        }
        value += nextChar;
      }
      tokens.push({ type: "quoted", value });
      continue;
    }

    if (char === "/") {
      let cursor = index + 1;
      let pattern = "";
      let escaped = false;
      while (cursor < query.length) {
        const nextChar = query[cursor];
        if (escaped) {
          pattern += nextChar;
          escaped = false;
          cursor += 1;
          continue;
        }
        if (nextChar === "\\") {
          pattern += nextChar;
          escaped = true;
          cursor += 1;
          continue;
        }
        if (nextChar === "/") {
          break;
        }
        pattern += nextChar;
        cursor += 1;
      }
      if (cursor < query.length && query[cursor] === "/") {
        cursor += 1;
        let flags = "";
        while (cursor < query.length && /[a-z]/i.test(query[cursor])) {
          flags += query[cursor];
          cursor += 1;
        }
        tokens.push({ type: "regex", pattern, flags });
        index = cursor;
        continue;
      }
    }

    let end = index;
    while (end < query.length && !/\s|\(|\)|:|=|<|>|!/.test(query[end])) {
      end += 1;
    }
    if (end === index) {
      throw new Error(`Unexpected token '${char}' at position ${index + 1}`);
    }
    pushWord(query.slice(index, end));
    index = end;
  }

  return tokens;
}

function isAdvancedQueryKeyword(token, keyword) {
  return token && token.type === "word" && token.value.toUpperCase() === keyword;
}

function isAdvancedQueryClauseStart(token) {
  return token && (token.type === "word" || token.type === "quoted" || token.type === "regex" || token.type === "lparen");
}

function parseAdvancedQuery(query) {
  const tokens = tokenizeAdvancedQuery(query);
  let index = 0;

  const peek = () => tokens[index] || null;
  const consume = () => tokens[index++] || null;

  const parsePrimary = () => {
    const token = peek();
    if (!token) {
      throw new Error("Unexpected end of query");
    }

    if (token.type === "lparen") {
      consume();
      const expr = parseOr();
      const close = consume();
      if (!close || close.type !== "rparen") {
        throw new Error("Missing closing parenthesis");
      }
      return expr;
    }

    return parseClause();
  };

  const parseUnary = () => {
    const token = peek();
    if (isAdvancedQueryKeyword(token, "NOT")) {
      consume();
      return { type: "not", child: parseUnary() };
    }
    return parsePrimary();
  };

  const parseAnd = () => {
    let left = parseUnary();

    while (true) {
      const token = peek();
      if (isAdvancedQueryKeyword(token, "AND")) {
        consume();
        left = { type: "and", left, right: parseUnary() };
        continue;
      }
      if (isAdvancedQueryClauseStart(token) && !isAdvancedQueryKeyword(token, "OR") && !isAdvancedQueryKeyword(token, "AND")) {
        left = { type: "and", left, right: parseUnary() };
        continue;
      }
      break;
    }

    return left;
  };

  const parseOr = () => {
    let left = parseAnd();

    while (isAdvancedQueryKeyword(peek(), "OR")) {
      consume();
      left = { type: "or", left, right: parseAnd() };
    }

    return left;
  };

  const parseFieldClause = (fieldName) => {
    const comparatorToken = peek();
    if (!comparatorToken || comparatorToken.type !== "comparator") {
      return { type: "term", value: fieldName };
    }

    consume();
    const valueToken = consume();
    if (!valueToken) {
      throw new Error(`Missing value after ${fieldName}${comparatorToken.value}`);
    }

    let value = valueToken.value || "";
    let kind = valueToken.type;
    if (valueToken.type === "regex") {
      kind = "regex";
      value = { pattern: valueToken.pattern, flags: valueToken.flags };
    }
    if (valueToken.type === "quoted" || valueToken.type === "word") {
      kind = valueToken.type;
    }

    return {
      type: "field",
      field: fieldName,
      comparator: comparatorToken.value,
      value,
      valueKind: kind
    };
  };

  const parseClause = () => {
    const first = consume();
    if (!first) {
      throw new Error("Unexpected end of query");
    }

    if (first.type === "quoted") {
      const next = peek();
      if (next && next.type === "comparator") {
        return parseFieldClause(first.value);
      }
      return { type: "term", value: first.value };
    }

    if (first.type === "regex") {
      return { type: "regex", value: { pattern: first.pattern, flags: first.flags } };
    }

    if (first.type !== "word") {
      throw new Error(`Unexpected token near ${first.type}`);
    }

    const next = peek();
    if (next && next.type === "comparator") {
      return parseFieldClause(first.value);
    }

    return { type: "term", value: first.value };
  };

  if (!tokens.length) {
    return null;
  }

  const ast = parseOr();
  if (index < tokens.length) {
    throw new Error(`Unexpected token ${tokens[index].type}`);
  }
  return ast;
}

function getComparableNumber(value) {
  const text = String(value || "").trim();
  if (!text) {
    return null;
  }
  const numeric = Number(text);
  return Number.isFinite(numeric) ? numeric : null;
}

function compareFieldValues(rawValue, comparator, expected, expectedKind) {
  const actual = String(rawValue || "");
  const actualLower = actual.toLowerCase();

  if (comparator === ":") {
    if (expectedKind === "regex") {
      try {
        return new RegExp(expected.pattern, expected.flags || "i").test(actual);
      } catch {
        return false;
      }
    }
    return actualLower.includes(String(expected || "").toLowerCase());
  }

  if (comparator === "!=") {
    if (expectedKind === "regex") {
      try {
        return !new RegExp(expected.pattern, expected.flags || "i").test(actual);
      } catch {
        return false;
      }
    }
    return actualLower !== String(expected || "").toLowerCase();
  }

  if (comparator === "=" || comparator === "==") {
    return actualLower === String(expected || "").toLowerCase();
  }

  if (comparator === ">" || comparator === ">=" || comparator === "<" || comparator === "<=") {
    const actualTimestamp = parseTimestampValue(actual);
    const expectedTimestamp = expectedKind === "quoted" || expectedKind === "word" ? parseTimestampValue(String(expected || "")) : null;
    const actualNumber = getComparableNumber(actual);
    const expectedNumber = getComparableNumber(expected);
    let left = null;
    let right = null;

    if (Number.isFinite(actualTimestamp) && Number.isFinite(expectedTimestamp)) {
      left = actualTimestamp;
      right = expectedTimestamp;
    } else if (Number.isFinite(actualNumber) && Number.isFinite(expectedNumber)) {
      left = actualNumber;
      right = expectedNumber;
    } else {
      left = actualLower;
      right = String(expected || "").toLowerCase();
    }

    if (comparator === ">") {
      return left > right;
    }
    if (comparator === ">=") {
      return left >= right;
    }
    if (comparator === "<") {
      return left < right;
    }
    return left <= right;
  }

  return actualLower.includes(String(expected || "").toLowerCase());
}

function evaluateAdvancedQueryAst(node, row) {
  if (!node) {
    return true;
  }

  switch (node.type) {
    case "and":
      return evaluateAdvancedQueryAst(node.left, row) && evaluateAdvancedQueryAst(node.right, row);
    case "or":
      return evaluateAdvancedQueryAst(node.left, row) || evaluateAdvancedQueryAst(node.right, row);
    case "not":
      return !evaluateAdvancedQueryAst(node.child, row);
    case "regex": {
      try {
        return new RegExp(node.value.pattern, node.value.flags || "i").test(Object.values(row).join(" "));
      } catch {
        return false;
      }
    }
    case "field": {
      const header = state.headers.find((candidate) => candidate.toLowerCase() === node.field.toLowerCase());
      if (!header) {
        return false;
      }
      return compareFieldValues(row[header], node.comparator, node.value, node.valueKind);
    }
    case "term": {
      const needle = String(node.value || "").toLowerCase();
      if (!needle) {
        return true;
      }
      return state.headers.some((header) => String(row[header] || "").toLowerCase().includes(needle));
    }
    default:
      return true;
  }
}

function evaluateAdvancedQuery(row) {
  const query = state.advancedSearch.trim();
  if (!query) {
    state.advancedSearchError = "";
    advancedSearchInput.removeAttribute("aria-invalid");
    advancedSearchInput.title = "";
    return true;
  }

  try {
    const ast = parseAdvancedQuery(query);
    state.advancedSearchError = "";
    advancedSearchInput.removeAttribute("aria-invalid");
    advancedSearchInput.title = "";
    return evaluateAdvancedQueryAst(ast, row);
  } catch (error) {
    state.advancedSearchError = error instanceof Error ? error.message : "Invalid advanced query";
    advancedSearchInput.setAttribute("aria-invalid", "true");
    advancedSearchInput.title = state.advancedSearchError;
    return true;
  }
}

function compileAdvancedQuery() {
  const query = state.advancedSearch.trim();
  if (!query) {
    state.advancedSearchError = "";
    advancedSearchInput.removeAttribute("aria-invalid");
    advancedSearchInput.title = "";
    return null;
  }

  try {
    const ast = parseAdvancedQuery(query);
    state.advancedSearchError = "";
    advancedSearchInput.removeAttribute("aria-invalid");
    advancedSearchInput.title = "";
    return ast;
  } catch (error) {
    state.advancedSearchError = error instanceof Error ? error.message : "Invalid advanced query";
    advancedSearchInput.setAttribute("aria-invalid", "true");
    advancedSearchInput.title = state.advancedSearchError;
    return undefined;
  }
}

function truncateFileTabLabel(label) {
  const safe = String(label || "Untitled").trim() || "Untitled";
  if (safe.length <= FILE_TAB_LABEL_MAX) {
    return safe;
  }
  return `${safe.slice(0, FILE_TAB_LABEL_MAX - 1)}…`;
}

function cloneRows(rows) {
  return rows.map((row) => ({ ...row }));
}

function cloneFilters(filters) {
  return Object.fromEntries(
    Object.entries(filters || {}).map(([header, value]) => [header, value ? { ...value } : value])
  );
}

function cloneFileBuffer(fileBuffer) {
  if (!fileBuffer || typeof fileBuffer.slice !== "function") {
    return null;
  }
  return fileBuffer.slice(0);
}

function getOpenDetailPaneSnapshot() {
  if (!rowDetailsOverlay.classList.contains("hidden")) {
    return {
      type: "row-details",
      rowId: rowDetailsOverlay.dataset.rowId || "",
      flexBasis: rowDetailsOverlay.style.flexBasis,
      scrollTop: rowDetailsLog.scrollTop
    };
  }

  if (!dataProfilePane.classList.contains("hidden")) {
    return {
      type: "data-profile",
      selectedHeader: dataProfileState.selectedHeader,
      searchQuery: dataProfileSearch.value,
      activityField: dataProfileActivityField.value,
      activityOperation: dataProfileActivityOperation.value,
      activityValue: dataProfileActivityValue.value,
      activityInterval: dataProfileActivityInterval.value,
      activityTimezone: dataProfileActivityTimezone.value,
      activityLegendPage: dataProfileState.activityLegendPage,
      activityHeight: dataProfileActivity.style.height,
      activityZoom: dataProfileState.activityZoom ? { ...dataProfileState.activityZoom } : null,
      columnListScrollTop: dataProfileColumnList.scrollTop,
      topValuesScrollTop: dataProfileTopValues.scrollTop
    };
  }

  return null;
}

function createTabSnapshotFromState() {
  return {
    headers: [...state.headers],
    rows: cloneRows(state.rows),
    filters: cloneFilters(state.filters),
    globalSearch: state.globalSearch,
    advancedSearch: state.advancedSearch,
    advancedSearchAst: state.advancedSearchAst ? structuredClone(state.advancedSearchAst) : null,
    advancedSearchError: state.advancedSearchError,
    selectedRowIds: Array.from(state.selectedRowIds),
    columnWidths: { ...state.columnWidths },
    rowNumberWidth: state.rowNumberWidth,
    sort: { ...state.sort },
    firstRowIsHeader: state.firstRowIsHeader,
    showRowNumbers: state.showRowNumbers,
    wordWrap: state.wordWrap,
    hideEmptyCols: state.hideEmptyCols,
    virtualizedRendering: state.virtualizedRendering,
    findQuery: state.findQuery,
    fileText: state.fileText,
    fileBuffer: cloneFileBuffer(state.fileBuffer),
    fileName: state.fileName,
    fileType: state.fileType,
    sqliteTables: [...state.sqliteTables],
    sqliteTableName: state.sqliteTableName,
    xlsxSheets: [...state.xlsxSheets],
    xlsxSheetName: state.xlsxSheetName,
    datetimeHeaders: [...state.datetimeHeaders],
    timeWindow: { ...state.timeWindow },
    groupByColumns: [...state.groupByColumns],
    expandedGroups: Array.from(state.expandedGroups),
    pinnedColumns: [...state.pinnedColumns],
    hiddenColumns: Array.from(state.hiddenColumns),
    rowColorByColumn: state.rowColorByColumn,
    cellOverlayFontSize,
    rowDetailsFontSize,
    // A batched render may not have restored the saved position yet.
    tableScrollPosition: renderState.pendingScrollRestore?.tabId === tabsState.activeTabId
      ? { ...renderState.pendingScrollRestore.position }
      : { left: tableScroll.scrollLeft, top: tableScroll.scrollTop },
    detailPane: getOpenDetailPaneSnapshot()
  };
}

function applyTabSnapshot(snapshot) {
  if (!snapshot) {
    return;
  }

  state.headers = [...(snapshot.headers || [])];
  state.rows = cloneRows(snapshot.rows || []);
  state.filters = cloneFilters(snapshot.filters || {});
  state.globalSearch = snapshot.globalSearch || "";
  state.advancedSearch = snapshot.advancedSearch || "";
  state.advancedSearchAst = snapshot.advancedSearchAst ? structuredClone(snapshot.advancedSearchAst) : null;
  state.advancedSearchError = snapshot.advancedSearchError || "";
  state.selectedRowIds = new Set(snapshot.selectedRowIds || []);
  state.selectedCells = new Set();
  state.cellSelectionAnchor = null;
  state.activeCell = null;
  state.columnWidths = { ...(snapshot.columnWidths || {}) };
  state.rowNumberWidth = Number(snapshot.rowNumberWidth) || 72;
  state.sort = snapshot.sort ? { ...snapshot.sort } : { header: null, direction: null };
  state.firstRowIsHeader = snapshot.firstRowIsHeader !== false;
  state.showRowNumbers = snapshot.showRowNumbers !== false;
  state.wordWrap = Boolean(snapshot.wordWrap);
  state.hideEmptyCols = Boolean(snapshot.hideEmptyCols);
  state.virtualizedRendering = Boolean(snapshot.virtualizedRendering);
  state.findQuery = snapshot.findQuery || "";
  state.fileText = snapshot.fileText || "";
  state.fileBuffer = cloneFileBuffer(snapshot.fileBuffer);
  state.fileName = snapshot.fileName || "";
  state.fileType = snapshot.fileType || "";
  state.sqliteTables = [...(snapshot.sqliteTables || [])];
  state.sqliteTableName = snapshot.sqliteTableName || "";
  state.xlsxSheets = [...(snapshot.xlsxSheets || [])];
  state.xlsxSheetName = snapshot.xlsxSheetName || "";
  state.datetimeHeaders = [...(snapshot.datetimeHeaders || [])];
  state.timeWindow = snapshot.timeWindow ? { ...snapshot.timeWindow } : { enabled: false, column: "", start: "", end: "" };
  state.groupByColumns = [...(snapshot.groupByColumns || [])];
  state.expandedGroups = new Set(snapshot.expandedGroups || []);
  state.pinnedColumns = [...(snapshot.pinnedColumns || [])];
  state.hiddenColumns = new Set(snapshot.hiddenColumns || []);
  state.rowColorByColumn = snapshot.rowColorByColumn || "";
  state.filteredRows = [];
  state.visibleRowIds = [];
  state.findMatches = [];
  state.findMatchLookup = new Set();
  state.activeFindMatchIndex = -1;

  globalSearchInput.value = state.globalSearch;
  advancedSearchInput.value = state.advancedSearch;
  findInput.value = state.findQuery;
  advancedSearchInput.title = state.advancedSearchError || "";
  if (state.advancedSearchError) {
    advancedSearchInput.setAttribute("aria-invalid", "true");
  } else {
    advancedSearchInput.removeAttribute("aria-invalid");
  }

  updateSqliteTablePicker();
  updateTimeWindowControls();
  renderGroupByChips();
  syncMenuCheckboxStates();
  applyTheme();
  applyWordWrapClass();
  updateSelectedActionsVisibility();
  applyCellOverlayFontSize(snapshot.cellOverlayFontSize || 12);
  applyRowDetailsFontSize(snapshot.rowDetailsFontSize || 12);
  updateDocumentTitle();

  if (!state.headers.length) {
    resetTableScrollPosition();
    tableZone.classList.add("hidden");
    dataTable.innerHTML = "";
    rowCount.textContent = "0";
    columnCount.textContent = "0";
    return;
  }

  tableZone.classList.remove("hidden");
  applyFilters();
  restoreDetailPane(snapshot.detailPane);
  renderTable({ resetScrollPosition: true, scrollPosition: snapshot.tableScrollPosition });
}

function getActiveTabRecord() {
  if (tabsState.activeTabId === null) {
    return null;
  }
  return tabsState.tabs.find((tab) => tab.id === tabsState.activeTabId) || null;
}

function updateDocumentTitle() {
  const baseTitle = "Timeline Exploder";
  const activeTab = getActiveTabRecord();
  const currentFileName = state.fileName || (activeTab ? activeTab.title : "");
  if (currentFileName) {
    document.title = `${baseTitle} - ${currentFileName}`;
  } else {
    document.title = baseTitle;
  }
}

function saveActiveTabSnapshot() {
  const activeTab = getActiveTabRecord();
  if (!activeTab) {
    return;
  }
  activeTab.title = state.fileName || activeTab.title;
  activeTab.snapshot = createTabSnapshotFromState();
}

function renderFileTabs() {
  if (!fileTabs) {
    return;
  }

  fileTabs.innerHTML = "";
  fileTabs.classList.toggle("hidden", tabsState.tabs.length === 0);

  tabsState.tabs.forEach((tab, index) => {
    const tabWrap = document.createElement("div");
    tabWrap.className = `file-tab${tab.id === tabsState.activeTabId ? " is-active" : ""}`;
    tabWrap.setAttribute("role", "presentation");
    tabWrap.setAttribute("draggable", "true");
    tabWrap.title = tab.title;
    tabWrap.dataset.tabId = String(tab.id);
    tabWrap.dataset.tabIndex = String(index);

    tabWrap.addEventListener("dragstart", onTabDragStart);
    tabWrap.addEventListener("dragover", onTabDragOver);
    tabWrap.addEventListener("dragleave", onTabDragLeave);
    tabWrap.addEventListener("drop", onTabDrop);
    tabWrap.addEventListener("dragend", onTabDragEnd);

    const tabBtn = document.createElement("button");
    tabBtn.type = "button";
    tabBtn.className = "file-tab-select";
    tabBtn.setAttribute("role", "tab");
    tabBtn.setAttribute("aria-selected", tab.id === tabsState.activeTabId ? "true" : "false");
    tabBtn.dataset.tabId = String(tab.id);

    const label = document.createElement("span");
    label.className = "file-tab-label";
    label.textContent = truncateFileTabLabel(tab.title);
    tabBtn.appendChild(label);

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "file-tab-close";
    closeBtn.setAttribute("aria-label", `Close ${tab.title}`);
    closeBtn.dataset.tabClose = String(tab.id);
    closeBtn.textContent = "×";
    closeBtn.setAttribute("draggable", "false");

    const profileBtn = document.createElement("button");
    profileBtn.type = "button";
    profileBtn.className = "file-tab-profile";
    profileBtn.setAttribute("aria-label", `Profile ${tab.title}`);
    profileBtn.dataset.tabProfile = String(tab.id);
    profileBtn.textContent = "◫";
    profileBtn.setAttribute("draggable", "false");
    profileBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      activateTab(tab.id);
      if (dataProfilePane.classList.contains("hidden")) {
        openDataProfilePane();
      }
    });

    tabWrap.appendChild(tabBtn);
    tabWrap.appendChild(profileBtn);
    tabWrap.appendChild(closeBtn);
    fileTabs.appendChild(tabWrap);
  });
}

function clearTabDragClasses() {
  if (!fileTabs) {
    return;
  }
  const tabs = fileTabs.querySelectorAll(".file-tab");
  tabs.forEach((t) => {
    t.classList.remove("is-dragging", "drag-drop-before", "drag-drop-after");
  });
}

function onTabDragStart(event) {
  const tabWrap = event.currentTarget;
  const tabId = Number(tabWrap.dataset.tabId);
  const index = Number(tabWrap.dataset.tabIndex);
  if (Number.isNaN(tabId) || Number.isNaN(index)) {
    return;
  }

  tabDragState.active = true;
  tabDragState.draggedTabId = tabId;
  tabDragState.draggedIndex = index;
  tabDragState.targetIndex = index;
  tabDragState.targetPosition = null;

  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", String(tabId));

  setTimeout(() => {
    if (tabDragState.active && tabWrap) {
      tabWrap.classList.add("is-dragging");
    }
  }, 0);
}

function onTabDragOver(event) {
  if (!tabDragState.active) {
    return;
  }
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";

  const targetTabWrap = event.currentTarget;
  const targetIndex = Number(targetTabWrap.dataset.tabIndex);
  if (Number.isNaN(targetIndex)) {
    return;
  }

  if (fileTabs) {
    const containerRect = fileTabs.getBoundingClientRect();
    if (event.clientX < containerRect.left + 36) {
      fileTabs.scrollLeft -= 10;
    } else if (event.clientX > containerRect.right - 36) {
      fileTabs.scrollLeft += 10;
    }
  }

  const rect = targetTabWrap.getBoundingClientRect();
  const midX = rect.left + rect.width / 2;
  const position = event.clientX > midX ? "after" : "before";

  tabDragState.targetIndex = targetIndex;
  tabDragState.targetPosition = position;

  const tabs = fileTabs.querySelectorAll(".file-tab");
  tabs.forEach((t) => t.classList.remove("drag-drop-before", "drag-drop-after"));

  if (
    tabDragState.draggedIndex !== targetIndex ||
    (position === "before" && targetIndex > 0) ||
    (position === "after" && targetIndex < tabsState.tabs.length - 1)
  ) {
    if (position === "before") {
      targetTabWrap.classList.add("drag-drop-before");
    } else {
      targetTabWrap.classList.add("drag-drop-after");
    }
  }
}

function onTabDragLeave(event) {
  const related = event.relatedTarget;
  if (event.currentTarget && (!related || !event.currentTarget.contains(related))) {
    event.currentTarget.classList.remove("drag-drop-before", "drag-drop-after");
  }
}

function onTabDrop(event) {
  if (!tabDragState.active) {
    return;
  }
  event.preventDefault();
  event.stopPropagation();

  finishTabReorder();
}

function onTabDragEnd() {
  clearTabDragClasses();
  tabDragState.active = false;
  tabDragState.draggedTabId = null;
  tabDragState.draggedIndex = -1;
  tabDragState.targetIndex = -1;
  tabDragState.targetPosition = null;
}

function onFileTabsDragOver(event) {
  if (!tabDragState.active) {
    return;
  }
  if (event.target === fileTabs) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    tabDragState.targetIndex = tabsState.tabs.length - 1;
    tabDragState.targetPosition = "after";

    const tabs = fileTabs.querySelectorAll(".file-tab");
    tabs.forEach((t) => t.classList.remove("drag-drop-before", "drag-drop-after"));
    if (tabs.length > 0) {
      tabs[tabs.length - 1].classList.add("drag-drop-after");
    }
  }
}

function onFileTabsDrop(event) {
  if (!tabDragState.active) {
    return;
  }
  if (event.target === fileTabs) {
    event.preventDefault();
    finishTabReorder();
  }
}

function finishTabReorder() {
  const fromIndex = tabDragState.draggedIndex;
  const targetIndex = tabDragState.targetIndex;
  const position = tabDragState.targetPosition;

  clearTabDragClasses();
  tabDragState.active = false;

  if (fromIndex < 0 || targetIndex < 0 || fromIndex >= tabsState.tabs.length || targetIndex >= tabsState.tabs.length) {
    return;
  }

  let destinationIndex = targetIndex;
  if (position === "after") {
    destinationIndex = targetIndex + 1;
  }

  if (fromIndex < destinationIndex) {
    destinationIndex -= 1;
  }

  if (fromIndex !== destinationIndex && destinationIndex >= 0 && destinationIndex < tabsState.tabs.length) {
    const [movedTab] = tabsState.tabs.splice(fromIndex, 1);
    tabsState.tabs.splice(destinationIndex, 0, movedTab);
    renderFileTabs();
  }
}

function activateTab(tabId, options = {}) {
  const { skipSave = false, suppressStatus = false } = options;
  const nextTab = tabsState.tabs.find((tab) => tab.id === tabId);
  if (!nextTab || (tabsState.activeTabId === tabId && !skipSave)) {
    return;
  }

  if (!skipSave) {
    saveActiveTabSnapshot();
  }

  tabsState.activeTabId = tabId;
  closeDocumentPanes();
  hideColumnContextMenu();
  hideFieldContextMenu();
  closeAllMenus();
  applyTabSnapshot(nextTab.snapshot);
  renderFileTabs();

  if (!suppressStatus) {
    setStatus(`Switched to ${nextTab.title}.`, "ok");
  }
}

function closeTab(tabId, options = {}) {
  const { suppressStatus = false } = options;
  const index = tabsState.tabs.findIndex((tab) => tab.id === tabId);
  if (index < 0) {
    return;
  }

  const wasActive = tabsState.activeTabId === tabId;
  const closingTitle = tabsState.tabs[index].title;
  tabsState.tabs.splice(index, 1);

  if (!tabsState.tabs.length) {
    tabsState.activeTabId = null;
    resetState();
    tableZone.classList.add("hidden");
    dataTable.innerHTML = "";
    rowCount.textContent = "0";
    columnCount.textContent = "0";
    renderFileTabs();
    if (!suppressStatus) {
      setStatus("File closed.", "ok");
    }
    return;
  }

  if (wasActive) {
    const fallback = tabsState.tabs[Math.max(0, index - 1)] || tabsState.tabs[0];
    tabsState.activeTabId = fallback.id;
    closeDocumentPanes();
    applyTabSnapshot(fallback.snapshot);
  }

  renderFileTabs();
  if (!suppressStatus) {
    setStatus(`Closed ${closingTitle}.`, "ok");
  }
}

function onFileTabsClick(event) {
  const closeBtn = event.target.closest("button[data-tab-close]");
  if (closeBtn) {
    event.stopPropagation();
    const tabId = Number(closeBtn.dataset.tabClose);
    if (!Number.isNaN(tabId)) {
      closeTab(tabId);
    }
    return;
  }

  const tabBtn = event.target.closest("button[data-tab-id]");
  if (!tabBtn) {
    return;
  }

  const tabId = Number(tabBtn.dataset.tabId);
  if (!Number.isNaN(tabId)) {
    activateTab(tabId);
  }
}

fileInput.addEventListener("change", onFileSelected);
openFileBtn.addEventListener("click", openFilePicker);
copySelectedBtn.addEventListener("click", () => {
  if (state.selectedCells.size) {
    copySelectedCells();
  } else {
    copySelectedRows();
  }
});
copyVisibleBtn.addEventListener("click", copyVisibleRows);
clearFiltersBtn.addEventListener("click", clearAllFilters);
clearGroupByBtn.addEventListener("click", clearGroupBy);
fileMenuBtn.addEventListener("click", toggleFileMenu);
optionsMenuBtn.addEventListener("click", toggleOptionsMenu);

function wireCursorAwareMenuSwitcher(button, openMenu) {
  button.addEventListener("pointerenter", () => {
    const ownMenu = button === fileMenuBtn ? fileMenu : optionsMenu;
    const anotherMenuIsOpen =
      !fileMenu.classList.contains("hidden") ||
      !optionsMenu.classList.contains("hidden");

    if (anotherMenuIsOpen && ownMenu.classList.contains("hidden")) {
      closeAllMenus();
      openMenu();
    }
  });
}

wireCursorAwareMenuSwitcher(fileMenuBtn, openFileMenu);
wireCursorAwareMenuSwitcher(optionsMenuBtn, openOptionsMenu);

const menuSubmenuItems = Array.from(document.querySelectorAll(".menu-submenu-item"));

function positionMenuSubmenu(item) {
  const submenu = item.querySelector(".menu-submenu");
  if (!submenu) {
    return;
  }

  const viewportMargin = 8;
  const triggerRect = item.getBoundingClientRect();

  submenu.style.position = "fixed";
  submenu.style.right = "auto";
  submenu.style.bottom = "auto";
  submenu.style.display = "block";
  submenu.style.overflowY = "auto";

  let left = triggerRect.right - 1;
  const maxWidth = window.innerWidth - viewportMargin * 2;
  const width = Math.min(Math.max(170, submenu.scrollWidth), maxWidth);
  if (left + width > window.innerWidth - viewportMargin) {
    left = triggerRect.left - width + 1;
  }
  left = Math.max(viewportMargin, left);

  const naturalHeight = submenu.scrollHeight;
  const maxHeight = window.innerHeight - viewportMargin * 2;
  const height = Math.min(naturalHeight, maxHeight);
  let top = triggerRect.top - 4;
  if (top + height > window.innerHeight - viewportMargin) {
    top = window.innerHeight - viewportMargin - height;
  }
  top = Math.max(viewportMargin, top);

  submenu.style.left = `${left}px`;
  submenu.style.top = `${top}px`;
  submenu.style.width = `${width}px`;
  submenu.style.maxHeight = `${height}px`;
}

function toggleMenuSubmenu(item) {
  const willOpen = !item.classList.contains("is-open");

  menuSubmenuItems.forEach((otherItem) => {
    const shouldStayOpen = otherItem === item && willOpen;
    otherItem.classList.toggle("is-open", shouldStayOpen);
    otherItem.classList.remove("menu-submenu-flip-right");
    otherItem.querySelector(".menu-submenu-trigger")?.setAttribute("aria-expanded", String(shouldStayOpen));

    if (!shouldStayOpen) {
      const otherSubmenu = otherItem.querySelector(".menu-submenu");
      if (otherSubmenu) {
        otherSubmenu.style.removeProperty("position");
        otherSubmenu.style.removeProperty("left");
        otherSubmenu.style.removeProperty("top");
        otherSubmenu.style.removeProperty("right");
        otherSubmenu.style.removeProperty("bottom");
        otherSubmenu.style.removeProperty("width");
        otherSubmenu.style.removeProperty("max-height");
        otherSubmenu.style.removeProperty("overflow-y");
        otherSubmenu.style.removeProperty("display");
      }
    }
  });

  if (willOpen) {
    positionMenuSubmenu(item);
  }
}

window.addEventListener("resize", () => {
  const openItem = menuSubmenuItems.find((item) => item.classList.contains("is-open"));
  if (openItem) {
    positionMenuSubmenu(openItem);
  }
});

menuSubmenuItems.forEach((item) => {
  item.querySelector(".menu-submenu-trigger")?.setAttribute("aria-expanded", "false");

  item.querySelector(".menu-submenu-trigger")?.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMenuSubmenu(item);
  });

  item.addEventListener("pointerleave", (event) => {
    const relatedTarget = event.relatedTarget;
    const submenu = item.querySelector(".menu-submenu");

    if (relatedTarget && (item.contains(relatedTarget) || submenu?.contains(relatedTarget))) {
      return;
    }

    item.classList.remove("is-open", "menu-submenu-flip-right");
    item.querySelector(".menu-submenu-trigger")?.setAttribute("aria-expanded", "false");

    if (submenu) {
      submenu.style.removeProperty("position");
      submenu.style.removeProperty("left");
      submenu.style.removeProperty("top");
      submenu.style.removeProperty("right");
      submenu.style.removeProperty("bottom");
      submenu.style.removeProperty("width");
      submenu.style.removeProperty("max-height");
      submenu.style.removeProperty("overflow-y");
      submenu.style.removeProperty("display");
    }
  });

  const submenu = item.querySelector(".menu-submenu");
  if (submenu) {
    submenu.addEventListener("pointerleave", (event) => {
      if (event.relatedTarget && item.contains(event.relatedTarget)) {
        return;
      }

      item.classList.remove("is-open", "menu-submenu-flip-right");
      item.querySelector(".menu-submenu-trigger")?.setAttribute("aria-expanded", "false");
      submenu.style.removeProperty("position");
      submenu.style.removeProperty("left");
      submenu.style.removeProperty("top");
      submenu.style.removeProperty("right");
      submenu.style.removeProperty("bottom");
      submenu.style.removeProperty("width");
      submenu.style.removeProperty("max-height");
      submenu.style.removeProperty("overflow-y");
      submenu.style.removeProperty("display");
    });
  }
});

helpBtn.addEventListener("click", openHelpOverlay);
globalSearchInput.addEventListener("input", onGlobalSearchInput);
advancedSearchToggleBtn.addEventListener("click", toggleAdvancedSearchPanel);
columnChartToggleBtn.addEventListener("click", toggleColumnChart);
advancedSearchRunBtn.addEventListener("click", applyAdvancedSearchInput);
advancedSearchClearBtn.addEventListener("click", clearAdvancedSearchQuery);
advancedSearchInput.addEventListener("keydown", onAdvancedSearchInputKeyDown);
advancedSearchWrap.addEventListener("dragenter", onAdvancedSearchDragEnter);
advancedSearchWrap.addEventListener("dragover", onAdvancedSearchDragOver);
advancedSearchWrap.addEventListener("dragleave", onAdvancedSearchDragLeave);
advancedSearchWrap.addEventListener("drop", onAdvancedSearchDrop);
groupByZone.addEventListener("dragenter", onGroupByZoneDragEnter);
groupByZone.addEventListener("dragover", onGroupByZoneDragOver);
groupByZone.addEventListener("dragleave", onGroupByZoneDragLeave);
groupByZone.addEventListener("drop", onGroupByZoneDrop);
sqliteTableSelect.addEventListener("change", onSqliteTableChange);
helpCloseBtn.addEventListener("click", closeHelpOverlay);
helpOverlay.addEventListener("click", onHelpOverlayClick);
cellOverlayCloseBtn.addEventListener("click", closeCellOverlay);
cellOverlay.addEventListener("click", onCellOverlayClick);
rowDetailsCloseBtn.addEventListener("click", closeRowDetailsOverlay);
dataProfileCloseBtn.addEventListener("click", closeDataProfilePane);
dataProfileSearch.addEventListener("input", renderDataProfileColumns);
dataProfileColumnList.addEventListener("click", onDataProfileColumnClick);
dataProfileActivityField.addEventListener("change", () => {
  dataProfileState.activityLegendPage = 0;
  renderDataProfileActivity();
});
dataProfileActivityOperation.addEventListener("change", () => {
  syncDataProfileActivityValueControl();
  dataProfileState.activityLegendPage = 0;
  renderDataProfileActivity();
});
dataProfileActivityValue.addEventListener("change", () => {
  dataProfileState.activityLegendPage = 0;
  renderDataProfileActivity();
});
dataProfileActivityInterval.addEventListener("change", renderDataProfileActivity);
dataProfileActivityTimezone.addEventListener("change", () => {
  const activeTab = getActiveTabRecord();
  if (activeTab) {
    activeTab.activityTimezone = dataProfileActivityTimezone.value;
  }
  renderDataProfileActivity();
});
dataProfileActivityResetZoom.addEventListener("click", resetActivityZoom);
dataProfileActivityChart.addEventListener("pointerdown", onActivitySelectionStart);
dataProfileActivityChart.addEventListener("pointermove", onActivityChartPointerMove);
dataProfileActivityChart.addEventListener("pointerup", onActivitySelectionEnd);
dataProfileActivityChart.addEventListener("pointercancel", cancelActivitySelection);
dataProfileActivityChart.addEventListener("lostpointercapture", cancelActivitySelection);
dataProfileActivityChart.addEventListener("pointerleave", hideActivityTooltip);
dataProfileActivityChart.addEventListener("focusin", onActivityChartFocus);
dataProfileActivityChart.addEventListener("focusout", hideActivityTooltip);
dataProfileActivityChart.addEventListener("wheel", onActivityTooltipWheel, { passive: false });
dataProfileActivityChart.addEventListener("keydown", onActivityTooltipKeyDown);
dataProfileActivityResizeHandle.addEventListener("pointerdown", onActivityResizeStart);
dataProfileActivityResizeHandle.addEventListener("keydown", onActivityResizeKeyDown);
dataProfileActivityResizeHandle.addEventListener("lostpointercapture", onActivityResizeStop);
columnStatsCloseBtn.addEventListener("click", closeColumnStatsOverlay);
columnStatsOverlay.addEventListener("click", onColumnStatsOverlayClick);
if (entropyController) {
  entropyController.bind();
}
dataTable.addEventListener("dblclick", onDataTableDoubleClick);
dataTable.addEventListener("click", onDataTableClick);
dataTable.addEventListener("mousedown", onDataTableCellMouseDown);
dataTable.addEventListener("contextmenu", onDataTableContextMenu);
cellFontSizeInput.addEventListener("input", onCellOverlayFontSizeInput);
cellFontDecreaseBtn.addEventListener("click", () => adjustCellOverlayFontSize(-1));
cellFontIncreaseBtn.addEventListener("click", () => adjustCellOverlayFontSize(1));
rowFontSizeInput.addEventListener("input", onRowDetailsFontSizeInput);
rowFontDecreaseBtn.addEventListener("click", () => adjustRowDetailsFontSize(-1));
rowFontIncreaseBtn.addEventListener("click", () => adjustRowDetailsFontSize(1));
rowDetailsCopyBtn.addEventListener("click", copyRowDetailsLog);
rowDetailsResizeHandle.addEventListener("mousedown", onRowDetailsResizeStart);
if (fileTabs) {
  fileTabs.addEventListener("click", onFileTabsClick);
  fileTabs.addEventListener("dragover", onFileTabsDragOver);
  fileTabs.addEventListener("drop", onFileTabsDrop);
}

openFileMenuItem.addEventListener("click", () => {
  closeAllMenus();
  openFilePicker();
});

closeFileMenuItem.addEventListener("click", () => {
  closeAllMenus();
  closeFile();
});

closeAllTabsMenuItem.addEventListener("click", () => {
  closeAllMenus();
  closeAllTabs();
});

closeOtherTabsMenuItem.addEventListener("click", () => {
  closeAllMenus();
  closeOtherTabs();
});

copySelectedMenuItem.addEventListener("click", () => {
  closeAllMenus();
  if (state.selectedCells.size) {
    copySelectedCells();
  } else {
    copySelectedRows();
  }
});

copySelectedHtmlMenuItem.addEventListener("click", () => {
  closeAllMenus();
  if (state.selectedCells.size) {
    copySelectedCellsAsHtml();
  } else {
    copySelectedRowsAsHtml();
  }
});

copyVisibleMenuItem.addEventListener("click", () => {
  closeAllMenus();
  copyVisibleRows();
});

copyVisibleHtmlMenuItem.addEventListener("click", () => {
  closeAllMenus();
  copyVisibleRowsAsHtml();
});

firstRowHeaderMenuItem.addEventListener("click", () => {
  closeAllMenus();
  toggleFirstRowIsHeader();
});

wordWrapMenuItem.addEventListener("click", () => {
  closeAllMenus();
  toggleWordWrap();
});

focusCellMenuItem.addEventListener("click", () => {
  closeAllMenus();
  toggleFocusCell();
});

lineNumberVisibleMenuItem.addEventListener("click", () => {
  closeAllMenus();
  toggleRowNumberVisibility();
});


timeWindowEnabledMenuItem.addEventListener("click", onTimeWindowEnabledMenuItemClick);
timeWindowFieldMenu.addEventListener("click", onTimeWindowFieldMenuClick);

fieldMenuViewRow.addEventListener("click", () => {
  openRowDetailsFromFieldContext();
});

fieldMenuCopySelectedHtml.addEventListener("click", () => {
  hideFieldContextMenu();
  if (state.selectedCells.size > 1) {
    copySelectedCells();
    return;
  }
  copySelectedRowsAsHtml();
});

fieldMenuCopyCellsHtml.addEventListener("click", () => {
  hideFieldContextMenu();
  copySelectedCellsAsHtml();
});

fieldMenuCopyValue.addEventListener("click", () => {
  copyFieldContextValue();
});

fieldMenuCopyCell.addEventListener("click", () => {
  copyFieldContextCell();
});

fieldMenuFilterEquals.addEventListener("click", () => {
  applyFieldFilter("equals");
});

fieldMenuFilterNotEquals.addEventListener("click", () => {
  applyFieldFilter("not_equals");
});

fieldMenuVirusTotal.addEventListener("click", () => {
  lookupFieldInVirusTotal();
});

hideEmptyColsMenuItem.addEventListener("click", () => {
  closeAllMenus();
  toggleHideEmptyCols();
});

virtualizedRenderMenuItem.addEventListener("click", () => {
  closeAllMenus();
  toggleVirtualizedRendering();
});

clearFiltersMenuItem.addEventListener("click", () => {
  closeAllMenus();
  clearAllFilters();
});

shannonEntropyMenuItem.addEventListener("click", () => {
  closeAllMenus();
  if (!entropyController) {
    setStatus("Entropy analyzer is unavailable right now.", "warn");
    return;
  }
  entropyController.open();
  entropyController.measure();
});

findInput.addEventListener("input", onFindInput);
findInput.addEventListener("keydown", onFindInputKeyDown);
findPrevBtn.addEventListener("click", findPreviousMatch);
findNextBtn.addEventListener("click", findNextMatch);
timeWindowStartInput.addEventListener("change", onTimeWindowInputChange);
timeWindowEndInput.addEventListener("change", onTimeWindowInputChange);
timeWindowClearBtn.addEventListener("click", clearTimeWindowFilter);

contextMenuPin.addEventListener("click", () => {
  if (columnContextState.header) {
    pinColumn(columnContextState.header);
  }
  hideColumnContextMenu();
});

contextMenuUnpin.addEventListener("click", () => {
  if (columnContextState.header) {
    unpinColumn(columnContextState.header);
  }
  hideColumnContextMenu();
});

contextMenuStats.addEventListener("click", () => {
  const header = columnContextState.header;
  hideColumnContextMenu();
  if (!header) {
    return;
  }
  openColumnStatsOverlay(header);
});

contextMenuColorRows.addEventListener("click", () => {
  const header = columnContextState.header;
  hideColumnContextMenu();
  if (!header) {
    return;
  }
  setRowColorByColumn(header);
});

contextMenuClearRowColor.addEventListener("click", () => {
  hideColumnContextMenu();
  clearRowColorByColumn();
});

contextMenuHide.addEventListener("click", () => {
  if (columnContextState.header) {
    hideColumn(columnContextState.header);
  }
  hideColumnContextMenu();
});

document.addEventListener("click", onDocumentClick);
document.addEventListener("keydown", onDocumentKeyDown, true);
document.addEventListener("dragenter", onDocumentFileDragEnter);
document.addEventListener("dragover", onDocumentFileDragOver);
document.addEventListener("dragleave", onDocumentFileDragLeave);
document.addEventListener("drop", onDocumentFileDrop);
document.addEventListener("mousemove", onColumnResizeMove);
document.addEventListener("mouseup", onColumnResizeStop);
document.addEventListener("mousemove", onGroupDragMove);
document.addEventListener("mouseup", onGroupDragEnd);
document.addEventListener("mousemove", onCellSelectionDragMove);
document.addEventListener("mouseup", onCellSelectionDragEnd);
document.addEventListener("mousemove", onRowDetailsResizeMove);
document.addEventListener("mouseup", onRowDetailsResizeStop);
document.addEventListener("pointermove", onActivityResizeMove);
document.addEventListener("pointerup", onActivityResizeStop);
document.addEventListener("pointercancel", onActivityResizeStop);
window.addEventListener("resize", updateActivityResizeHandle);
window.addEventListener("blur", hideActivityTooltip);
groupByList.addEventListener("dragover", onGroupListDragOver);
groupByList.addEventListener("drop", onGroupListDrop);

loadThemePreference();
loadRowNumberVisibilityPreference();
loadFocusCellPreference();
syncMenuCheckboxStates();
applyTheme();
applyWordWrapClass();
updateSelectedActionsVisibility();
updateSqliteTablePicker();
updateTimeWindowControls();
applyCellOverlayFontSize(cellOverlayFontSize);
applyRowDetailsFontSize(rowDetailsFontSize);
renderFileTabs();
updateDocumentTitle();

async function onFileSelected(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) {
    return;
  }

  await loadFiles(files);
  fileInput.value = "";
}

async function loadFiles(files) {
  const loadVersion = fileLoadVersion;
  const list = Array.from(files || []).filter(Boolean);
  if (!list.length) {
    return;
  }

  const acceptedFiles = [];
  let rejectedCount = 0;

  for (const file of list) {
    const supported = await isSupportedUploadFile(file);
    if (loadVersion !== fileLoadVersion) {
      return;
    }
    if (supported) {
      acceptedFiles.push(file);
    } else {
      rejectedCount += 1;
    }
  }

  if (!acceptedFiles.length) {
    if (rejectedCount) {
      setStatus("No compatible files selected.", "warn");
    }
    return;
  }

  if (rejectedCount) {
    setStatus(`Skipped ${rejectedCount} incompatible file${rejectedCount === 1 ? "" : "s"}.`, "warn");
  }

  for (const file of acceptedFiles) {
    if (loadVersion !== fileLoadVersion) {
      return;
    }
    await loadFile(file, loadVersion);
  }
}

function getFileExtension(fileName) {
  const fileNameParts = String(fileName || "").toLowerCase().split(".");
  return fileNameParts.length > 1 ? fileNameParts[fileNameParts.length - 1] : "";
}

function isBlockedUploadMime(type) {
  if (!type) {
    return false;
  }

  if (BLOCKED_UPLOAD_MIME_PREFIXES.some((prefix) => type.startsWith(prefix))) {
    return true;
  }

  return BLOCKED_UPLOAD_MIME_TYPES.has(type);
}

async function looksLikeTextFile(file) {
  try {
    const sample = new Uint8Array(await file.slice(0, 4096).arrayBuffer());
    return !sample.includes(0);
  } catch (error) {
    return true;
  }
}

async function isSupportedUploadFile(file) {
  if (!file) {
    return false;
  }

  const type = String(file.type || "").toLowerCase();
  if (isBlockedUploadMime(type)) {
    return false;
  }

  const extension = getFileExtension(file.name);
  if (
    extension === "csv"
    || extension === "tsv"
    || extension === "json"
    || extension === "jsonl"
    || (sqliteSupport && sqliteSupport.isSqliteExtension(extension))
    || isXlsxExtension(extension)
  ) {
    return true;
  }

  if (sqliteSupport && sqliteSupport.isSqliteMimeType(type)) {
    return true;
  }

  if (isXlsxMimeType(type)) {
    return true;
  }

  if (sqliteSupport && await sqliteSupport.isSqliteFile(file)) {
    return true;
  }

  if (!type || type === "application/octet-stream" || type.startsWith("text/")) {
    return looksLikeTextFile(file);
  }

  return false;
}

async function loadFile(file, loadVersion = fileLoadVersion) {
  if (!file || loadVersion !== fileLoadVersion) {
    return;
  }
  const isCancelled = () => loadVersion !== fileLoadVersion;

  const previousTabId = tabsState.activeTabId;
  saveActiveTabSnapshot();

  const newTab = {
    id: tabsState.nextTabId++,
    title: file.name,
    snapshot: null
  };
  tabsState.tabs.push(newTab);
  tabsState.activeTabId = newTab.id;
  renderFileTabs();

  resetState();

  // Default virtualization behavior is based on incoming file size.
  state.virtualizedRendering = file.size >= AUTO_VIRTUALIZE_THRESHOLD_BYTES;
  syncMenuCheckboxStates();

  setStatus(`Reading ${file.name}...`);
  showLoadingProgress(5, `Reading ${file.name}...`);

  try {
    await yieldToBrowser();
    if (isCancelled()) {
      return;
    }
    state.fileName = file.name;
    state.fileType = file.type || "";
    state.sqliteTables = [];
    state.sqliteTableName = "";
    state.xlsxSheets = [];
    state.xlsxSheetName = "";
    updateDocumentTitle();

    const extension = getFileExtension(file.name);
    const isSqlite = sqliteSupport && await sqliteSupport.isSqliteFile(file);
    if (isCancelled()) {
      return;
    }
    const isXlsx = !isSqlite && (isXlsxExtension(extension) || isXlsxMimeType(file.type || ""));
    if (isSqlite) {
      state.fileType = sqliteSupport.MIME_TYPE;
    } else if (isXlsx && !state.fileType) {
      state.fileType = XLSX_MIME_TYPE;
    }

    if (isSqlite || isXlsx) {
      const fileBuffer = await file.arrayBuffer();
      if (isCancelled()) {
        return;
      }
      state.fileBuffer = fileBuffer;
      state.fileText = "";
    } else {
      const fileText = await file.text();
      if (isCancelled()) {
        return;
      }
      state.fileText = fileText;
      state.fileBuffer = null;
    }

    showLoadingProgress(25, "Parsing file...");
    await yieldToBrowser();
    if (isCancelled()) {
      return;
    }
    await parseCurrentFile(isCancelled);
    if (isCancelled()) {
      return;
    }
    if (shouldAutoVirtualize()) {
      state.virtualizedRendering = true;
      syncMenuCheckboxStates();
    }

    showLoadingProgress(55, "Applying filters...");
    applyFilters();

    await renderTable({
      showProgress: true,
      progressBase: 72,
      progressSpan: 26,
      progressLabel: "Rendering rows",
      keepProgressVisible: true,
      resetScrollPosition: true
    });
    if (isCancelled()) {
      return;
    }
    showLoadingProgress(100, "Done");

    const sqliteTableLabel = getSubDatasetStatusLabel();
    newTab.snapshot = createTabSnapshotFromState();
    renderFileTabs();
    setStatus(`Loaded ${state.rows.length} row${state.rows.length === 1 ? "" : "s"} from ${file.name}${sqliteTableLabel}.`, "ok");
    window.setTimeout(hideLoadingProgress, 280);
  } catch (error) {
    console.error(error);
    if (isCancelled()) {
      return;
    }
    hideLoadingProgress();
    tabsState.tabs = tabsState.tabs.filter((tab) => tab.id !== newTab.id);

    if (previousTabId !== null && tabsState.tabs.some((tab) => tab.id === previousTabId)) {
      tabsState.activeTabId = previousTabId;
      activateTab(previousTabId, { skipSave: true, suppressStatus: true });
    } else if (tabsState.tabs.length) {
      const fallbackTab = tabsState.tabs[tabsState.tabs.length - 1];
      tabsState.activeTabId = fallbackTab.id;
      closeDocumentPanes();
      applyTabSnapshot(fallbackTab.snapshot);
      renderFileTabs();
    } else {
      tabsState.activeTabId = null;
      resetState();
      tableZone.classList.add("hidden");
      dataTable.innerHTML = "";
      rowCount.textContent = "0";
      columnCount.textContent = "0";
      renderFileTabs();
    }

    setStatus("Could not parse this file. Check the file format and try again.", "warn");
  }
}

function eventHasFiles(event) {
  const types = event.dataTransfer?.types;
  if (!types) {
    return false;
  }

  return Array.from(types).includes("Files");
}

function setFileDropActive(isActive) {
  if (!appShell) {
    return;
  }

  appShell.dataset.fileDropActive = isActive ? "true" : "false";
  if (fileDropOverlay) {
    fileDropOverlay.setAttribute("aria-hidden", isActive ? "false" : "true");
  }
}

function onDocumentFileDragEnter(event) {
  if (!eventHasFiles(event)) {
    return;
  }

  event.preventDefault();
  fileDropState.dragDepth += 1;
  setFileDropActive(true);
}

function onDocumentFileDragOver(event) {
  if (!eventHasFiles(event)) {
    return;
  }

  event.preventDefault();
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = "copy";
  }
  setFileDropActive(true);
}

function onDocumentFileDragLeave(event) {
  if (!eventHasFiles(event)) {
    return;
  }

  event.preventDefault();
  fileDropState.dragDepth = Math.max(0, fileDropState.dragDepth - 1);
  if (fileDropState.dragDepth === 0) {
    setFileDropActive(false);
  }
}

async function onDocumentFileDrop(event) {
  if (!eventHasFiles(event)) {
    return;
  }

  event.preventDefault();
  fileDropState.dragDepth = 0;
  setFileDropActive(false);

  const files = Array.from(event.dataTransfer?.files || []);
  if (!files.length) {
    return;
  }

  await loadFiles(files);
}

async function parseCurrentFile(isCancelled = () => false) {
  const extension = state.fileName.split(".").pop()?.toLowerCase() || "";
  const normalizedType = state.fileType.toLowerCase();
  const hasBuffer = Boolean(state.fileBuffer);

  if (hasBuffer && sqliteSupport && sqliteSupport.isSqliteFileType(extension, normalizedType)) {
    await parseSqlite(state.fileBuffer, isCancelled);
    return;
  }

  if (hasBuffer && (isXlsxExtension(extension) || isXlsxMimeType(normalizedType))) {
    await parseXlsx(state.fileBuffer);
    return;
  }

  state.sqliteTables = [];
  state.sqliteTableName = "";
  state.xlsxSheets = [];
  state.xlsxSheetName = "";
  updateSqliteTablePicker();

  if (!state.fileText) {
    return;
  }

  if (extension === "jsonl") {
    parseJsonLines(state.fileText);
  } else if (extension === "json" || state.fileType.includes("json")) {
    parseJson(state.fileText);
  } else if (extension === "tsv" || state.fileType.includes("tab-separated-values")) {
    parseTsv(state.fileText);
  } else {
    parseCsv(state.fileText);
  }
}

const XLSX_MIME_TYPE = xlsxSupport?.MIME_TYPE || "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

function isXlsxExtension(extension) {
  if (!xlsxSupport || typeof xlsxSupport.isXlsxExtension !== "function") {
    return false;
  }
  return xlsxSupport.isXlsxExtension(extension);
}

function isXlsxMimeType(type) {
  if (!xlsxSupport || typeof xlsxSupport.isXlsxMimeType !== "function") {
    return false;
  }
  return xlsxSupport.isXlsxMimeType(type);
}

async function loadScript(url, globalReady) {
  if (globalReady()) {
    return;
  }
  await new Promise((resolve, reject) => {
    const existing = [...document.scripts].find((script) => script.src === new URL(url, document.baseURI).href);
    if (existing) {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", reject, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = url;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Could not load ${url}`));
    document.head.appendChild(script);
  });
  if (!globalReady()) {
    throw new Error(`Runtime from ${url} did not initialize.`);
  }
}

let sqliteRuntimePromise = null;
let xlsxRuntimePromise = null;

async function ensureSqliteRuntime() {
  if (sqliteRuntimePromise) {
    return sqliteRuntimePromise;
  }
  sqliteRuntimePromise = loadSqliteRuntime();
  return sqliteRuntimePromise;
}

async function loadSqliteRuntime() {
  await loadScript("https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.min.js", () => typeof initSqlJs === "function");
}

async function ensureXlsxRuntime() {
  if (xlsxRuntimePromise) {
    return xlsxRuntimePromise;
  }
  xlsxRuntimePromise = loadXlsxRuntime();
  return xlsxRuntimePromise;
}

async function loadXlsxRuntime() {
  await loadScript("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js", () => typeof XLSX !== "undefined");
}

async function parseSqlite(buffer, isCancelled = () => false) {
  await ensureSqliteRuntime();
  if (!sqliteSupport || typeof sqliteSupport.parseDatabase !== "function") {
    throw new Error("SQLite support module is unavailable.");
  }

  const databaseData = await sqliteSupport.parseDatabase(buffer, state.sqliteTableName);
  if (isCancelled()) {
    return;
  }
  state.xlsxSheets = [];
  state.xlsxSheetName = "";
  state.sqliteTables = databaseData.tableNames;
  state.sqliteTableName = databaseData.selectedTableName;
  updateSqliteTablePicker();
  hydrateState(databaseData.headers, databaseData.rows);
}

async function parseXlsx(buffer) {
  await ensureXlsxRuntime();
  if (!xlsxSupport || typeof xlsxSupport.parseWorkbook !== "function") {
    throw new Error("XLSX support module is unavailable.");
  }

  const workbookData = xlsxSupport.parseWorkbook(buffer, state.xlsxSheetName);

  state.sqliteTables = [];
  state.sqliteTableName = "";
  state.xlsxSheets = workbookData.sheetNames;
  state.xlsxSheetName = workbookData.selectedSheetName;

  updateSqliteTablePicker();

  const rowsMatrix = workbookData.matrix;
  if (!rowsMatrix.length) {
    hydrateState([], []);
    return;
  }

  if (state.firstRowIsHeader) {
    const headerRow = Array.isArray(rowsMatrix[0]) ? rowsMatrix[0] : [];
    const width = rowsMatrix.reduce((max, row) => Math.max(max, Array.isArray(row) ? row.length : 0), 0);
    const headers = Array.from({ length: width }, (_, index) => String(headerRow[index] || `Column ${index + 1}`).trim() || `Column ${index + 1}`);
    const bodyRows = rowsMatrix.slice(1).map((row) => normalizeArrayRow(Array.isArray(row) ? row : [], headers));
    hydrateState(headers, bodyRows);
    return;
  }

  const width = rowsMatrix.reduce((max, row) => Math.max(max, Array.isArray(row) ? row.length : 0), 0);
  const headers = Array.from({ length: width }, (_, index) => `Column ${index + 1}`);
  const rows = rowsMatrix.map((row) => normalizeArrayRow(Array.isArray(row) ? row : [], headers));
  hydrateState(headers, rows);
}

function updateSqliteTablePicker() {
  const hasSqliteTables = state.sqliteTables.length > 0;
  const hasXlsxSheets = state.xlsxSheets.length > 0;
  const shouldShow = hasSqliteTables || hasXlsxSheets;
  sqliteTableWrap.classList.toggle("hidden", !shouldShow);

  if (!shouldShow) {
    sqliteTableSelect.innerHTML = "";
    sqliteTableSelect.setAttribute("aria-label", "Select dataset table");
    return;
  }

  sqliteTableSelect.innerHTML = "";
  const options = hasSqliteTables ? state.sqliteTables : state.xlsxSheets;
  const selectedValue = hasSqliteTables ? state.sqliteTableName : state.xlsxSheetName;
  const ariaLabel = hasSqliteTables ? "Select SQLite table" : "Select workbook sheet";

  options.forEach((tableName) => {
    const option = document.createElement("option");
    option.value = tableName;
    option.textContent = tableName;
    sqliteTableSelect.appendChild(option);
  });

  sqliteTableSelect.value = selectedValue;
  sqliteTableSelect.setAttribute("aria-label", ariaLabel);
}

async function onSqliteTableChange(event) {
  const nextTable = event.target.value;
  if (!nextTable || !state.fileBuffer) {
    return;
  }

  const hasSqliteTables = state.sqliteTables.length > 0;
  const hasXlsxSheets = state.xlsxSheets.length > 0;
  if (!hasSqliteTables && !hasXlsxSheets) {
    return;
  }

  if (hasSqliteTables) {
    if (nextTable === state.sqliteTableName) {
      return;
    }
    state.sqliteTableName = nextTable;
  } else {
    if (nextTable === state.xlsxSheetName) {
      return;
    }
    state.xlsxSheetName = nextTable;
  }

  try {
    const loadingLabel = hasSqliteTables ? `Loading table ${nextTable}...` : `Loading sheet ${nextTable}...`;
    showLoadingProgress(35, loadingLabel);
    await yieldToBrowser();
    await parseCurrentFile();
    applyFilters();
    await renderTable({ keepProgressVisible: true });
    hideLoadingProgress();
    setStatus(hasSqliteTables ? `Showing SQLite table ${nextTable}.` : `Showing sheet ${nextTable}.`, "ok");
  } catch (error) {
    console.error(error);
    hideLoadingProgress();
    setStatus(hasSqliteTables ? `Could not load table ${nextTable}.` : `Could not load sheet ${nextTable}.`, "warn");
  }
}

function getSubDatasetStatusLabel() {
  if (state.sqliteTableName) {
    return ` (table ${state.sqliteTableName})`;
  }
  if (state.xlsxSheetName) {
    return ` (sheet ${state.xlsxSheetName})`;
  }
  return "";
}

function openFilePicker() {
  fileInput.click();
}

function toggleFileMenu() {
  const isOpen = !fileMenu.classList.contains("hidden");
  closeAllMenus();
  if (!isOpen) {
    openFileMenu();
  }
}

function toggleOptionsMenu() {
  const isOpen = !optionsMenu.classList.contains("hidden");
  closeAllMenus();
  if (!isOpen) {
    openOptionsMenu();
  }
}

function openFileMenu() {
  fileMenu.classList.remove("hidden");
  fileMenuBtn.setAttribute("aria-expanded", "true");
}

function closeFileMenu() {
  fileMenu.classList.add("hidden");
  fileMenuBtn.setAttribute("aria-expanded", "false");
}

function openOptionsMenu() {
  optionsMenu.classList.remove("hidden");
  optionsMenuBtn.setAttribute("aria-expanded", "true");
}

function closeOptionsMenu() {
  optionsMenu.classList.add("hidden");
  optionsMenuBtn.setAttribute("aria-expanded", "false");
}

function closeAllMenus() {
  closeFileMenu();
  closeOptionsMenu();
  document.querySelectorAll(".menu-submenu-item").forEach((item) => {
    item.classList.remove("is-open", "menu-submenu-flip-right");
    item.querySelector(".menu-submenu-trigger")?.setAttribute("aria-expanded", "false");

    const submenu = item.querySelector(".menu-submenu");
    if (submenu) {
      submenu.style.removeProperty("position");
      submenu.style.removeProperty("left");
      submenu.style.removeProperty("top");
      submenu.style.removeProperty("right");
      submenu.style.removeProperty("bottom");
      submenu.style.removeProperty("width");
      submenu.style.removeProperty("max-height");
      submenu.style.removeProperty("overflow-y");
      submenu.style.removeProperty("display");
    }
  });
}

function onDocumentClick(event) {
  if (!dataTable.contains(event.target) && !event.target.closest("#optionsMenuBtn, #optionsMenu") && state.selectedCells.size) {
    state.selectedCells.clear();
    state.cellSelectionAnchor = null;
    state.activeCell = null;
    syncCellSelectionInDom();
  }

  const anyOpen =
    !fileMenu.classList.contains("hidden") ||
    !optionsMenu.classList.contains("hidden") ||
    !columnContextMenu.classList.contains("hidden") ||
    !fieldContextMenu.classList.contains("hidden");
  if (!anyOpen) {
    hideColumnContextMenu();
    hideFieldContextMenu();
    return;
  }

  const clickedInsideMenu = event.target.closest("[data-menu-container]");
  if (!clickedInsideMenu) {
    closeAllMenus();
  }
  hideColumnContextMenu();
  hideFieldContextMenu();
}

function isEditableTarget(target) {
  if (!target || !(target instanceof HTMLElement)) {
    return false;
  }

  if (target.isContentEditable) {
    return true;
  }

  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

function onDocumentKeyDown(event) {
  if (event.key === "Escape" && activitySelectionState.active) {
    event.preventDefault();
    cancelActivitySelection();
    return;
  }
  if (event.key === "Escape" && !dataProfileActivityTooltip.classList.contains("hidden")) {
    hideActivityTooltip();
    return;
  }
  if (event.key === "Escape" && !fieldContextMenu.classList.contains("hidden")) {
    hideFieldContextMenu();
    return;
  }

  if (!rowDetailsOverlay.classList.contains("hidden")) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeRowDetailsOverlay();
      return;
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      navigateRowDetails(event.key === "ArrowUp" ? -1 : 1);
      return;
    }
  }

  if (event.key === "Escape" && !columnStatsOverlay.classList.contains("hidden")) {
    closeColumnStatsOverlay();
    return;
  }

  if (event.key === "Escape" && !cellOverlay.classList.contains("hidden")) {
    closeCellOverlay();
    return;
  }

  if (event.key === "Escape" && !helpOverlay.classList.contains("hidden")) {
    closeHelpOverlay();
    return;
  }

  if (entropyController && entropyController.handleEscape(event)) {
    return;
  }

  const isTyping = isEditableTarget(event.target);
  const key = event.key.toLowerCase();
  const isMod = event.ctrlKey || event.metaKey;
  const isAltOnly = event.altKey && !isMod;

  if (isMod && !event.shiftKey && !event.altKey && key === "a" && !isTyping && state.filteredRows.length) {
    const visibleHeaders = getVisibleHeaders();
    if (visibleHeaders.length) {
      event.preventDefault();
      const selected = new Set();
      state.filteredRows.forEach((row) => {
        visibleHeaders.forEach((header) => selected.add(getCellSelectionKey(row.__rowId, header)));
      });
      state.selectedCells = selected;
      state.cellSelectionAnchor = { rowId: state.filteredRows[0].__rowId, header: visibleHeaders[0] };
      state.activeCell = {
        rowId: state.filteredRows[state.filteredRows.length - 1].__rowId,
        header: visibleHeaders[visibleHeaders.length - 1]
      };
      syncCellSelectionInDom();
      return;
    }
  }

  if (isMod && event.shiftKey && key === "c" && !isTyping && (state.selectedCells.size || state.selectedRowIds.size)) {
    event.preventDefault();
    if (state.selectedCells.size) {
      copySelectedCellsAsHtml();
    } else {
      copySelectedRowsAsHtml();
    }
    return;
  }

  if (isMod && !event.shiftKey && key === "c" && !isTyping && state.selectedCells.size) {
    event.preventDefault();
    copySelectedCells();
    return;
  }

  if (!isTyping && !isMod && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
    if (moveActiveCellSelection(event.key, event.shiftKey)) {
      event.preventDefault();
      return;
    }
  }

  if (event.key === "F3" && state.headers.length) {
    event.preventDefault();
    if (event.shiftKey) {
      findPreviousMatch();
    } else {
      findNextMatch();
    }
    return;
  }

  if (isTyping && !isMod) {
    return;
  }

  if (isAltOnly && key === "g" && state.headers.length) {
    event.preventDefault();
    globalSearchInput.focus();
    globalSearchInput.select();
    return;
  }

  if (isAltOnly && key === "a" && state.headers.length) {
    event.preventDefault();
    if (advancedSearchWrap.classList.contains("hidden")) {
      toggleAdvancedSearchPanel();
    } else {
      advancedSearchInput.focus();
      advancedSearchInput.select();
    }
    return;
  }

  if (isAltOnly && key === "f" && state.headers.length) {
    event.preventDefault();
    clearAllFilters();
    return;
  }

  if (isAltOnly && key === "v" && state.headers.length) {
    event.preventDefault();
    copyVisibleRows();
    return;
  }

  if (isAltOnly && key === "s" && state.headers.length) {
    event.preventDefault();
    if (state.selectedCells.size) {
      copySelectedCells();
    } else {
      copySelectedRows();
    }
    return;
  }

  if (isAltOnly && key === "b" && state.groupByColumns.length) {
    event.preventDefault();
    clearGroupBy();
    setStatus("Grouping cleared.", "ok");
    return;
  }

  const isOpenShortcut = isMod && key === "o";
  if (isOpenShortcut) {
    event.preventDefault();
    closeAllMenus();
    openFilePicker();
    return;
  }

  const isFindShortcut = isMod && key === "f";
  if (isFindShortcut && state.headers.length) {
    event.preventDefault();
    showFindBar();
    return;
  }

  if (event.key === "Escape") {
    closeAllMenus();
    hideColumnContextMenu();
    hideFieldContextMenu();
    if (document.activeElement === findInput) {
      findInput.blur();
    }
  }
}

function openHelpOverlay() {
  closeAllMenus();
  hideColumnContextMenu();
  helpOverlay.classList.remove("hidden");
  helpBtn.setAttribute("aria-expanded", "true");
  helpCloseBtn.focus();
}

function closeHelpOverlay() {
  helpOverlay.classList.add("hidden");
  helpBtn.setAttribute("aria-expanded", "false");
}

function onHelpOverlayClick(event) {
  if (event.target === helpOverlay) {
    closeHelpOverlay();
  }
}

function onDataTableDoubleClick(event) {
  const rowNumberCell = event.target.closest("td.row-number-cell");
  if (rowNumberCell) {
    const row = rowNumberCell.parentElement;
    const rowId = row?.querySelector("td[data-row-id]")?.dataset?.rowId || "";
    if (rowId) {
      openRowDetailsOverlay(rowId);
    }
    return;
  }

  const cell = event.target.closest("td[data-row-id][data-header]");
  if (!cell) {
    return;
  }

  const value = cell.textContent || "";
  const rowId = cell.dataset.rowId || "";
  const rowFromState = getRowById(rowId);
  const rowIndex = rowFromState ? Number(rowFromState.__sourceIndex) + 1 : null;
  openCellOverlay({
    header: cell.dataset.header || "Field",
    value,
    rowIndex: Number.isFinite(rowIndex) ? rowIndex : null
  });
}

function getCellSelectionKey(rowId, header) {
  return `${rowId}\u241f${header}`;
}

function isCellSelected(rowId, header) {
  return state.selectedCells.has(getCellSelectionKey(rowId, header));
}

function syncCellSelectionInDom() {
  updateSelectedActionsVisibility();
  const cells = dataTable.querySelectorAll("td[data-row-id][data-header]");
  cells.forEach((cell) => {
    applyCellSelectionClasses(cell, cell.dataset.rowId, cell.dataset.header);
  });
  syncFocusCellInDom();
}

function syncFocusCellInDom() {
  const activeCell = state.focusCell ? state.activeCell : null;
  if (!activeCell) {
    dataTable.querySelectorAll(".focus-cell-row, .focus-cell-column").forEach((element) => {
      element.classList.remove("focus-cell-row", "focus-cell-column");
    });
    return;
  }
  dataTable.querySelectorAll("tbody .row-menu-trigger").forEach((button) => {
    button.closest("tr").classList.toggle("focus-cell-row", button.dataset.rowId === activeCell.rowId);
  });
  dataTable.querySelectorAll("td[data-row-id][data-header]").forEach((cell) => {
    cell.classList.toggle("focus-cell-column", cell.dataset.header === activeCell.header);
  });
}

function applyCellSelectionClasses(cell, rowId, header) {
  const isSelected = isCellSelected(rowId, header);
  cell.classList.toggle("cell-selected", isSelected);
  cell.classList.remove("cell-selection-top", "cell-selection-right", "cell-selection-bottom", "cell-selection-left");
  if (!isSelected) {
    return;
  }

  const visibleHeaders = getVisibleHeaders();
  const rowIndex = state.filteredRows.findIndex((row) => row.__rowId === rowId);
  const columnIndex = visibleHeaders.indexOf(header);
  const adjacentCellSelected = (nextRowIndex, nextColumnIndex) => {
    const row = state.filteredRows[nextRowIndex];
    const nextHeader = visibleHeaders[nextColumnIndex];
    return Boolean(row && nextHeader && isCellSelected(row.__rowId, nextHeader));
  };

  cell.classList.toggle("cell-selection-top", !adjacentCellSelected(rowIndex - 1, columnIndex));
  cell.classList.toggle("cell-selection-right", !adjacentCellSelected(rowIndex, columnIndex + 1));
  cell.classList.toggle("cell-selection-bottom", !adjacentCellSelected(rowIndex + 1, columnIndex));
  cell.classList.toggle("cell-selection-left", !adjacentCellSelected(rowIndex, columnIndex - 1));
}

function selectCellRange(anchor, target) {
  const visibleHeaders = getVisibleHeaders();
  const anchorRowIndex = state.filteredRows.findIndex((row) => row.__rowId === anchor.rowId);
  const targetRowIndex = state.filteredRows.findIndex((row) => row.__rowId === target.rowId);
  const anchorColumnIndex = visibleHeaders.indexOf(anchor.header);
  const targetColumnIndex = visibleHeaders.indexOf(target.header);
  if (anchorRowIndex < 0 || targetRowIndex < 0 || anchorColumnIndex < 0 || targetColumnIndex < 0) {
    state.selectedCells = new Set([getCellSelectionKey(target.rowId, target.header)]);
    state.cellSelectionAnchor = target;
    syncCellSelectionInDom();
    return;
  }

  state.selectedCells = new Set();
  const [firstRow, lastRow] = [anchorRowIndex, targetRowIndex].sort((first, second) => first - second);
  const [firstColumn, lastColumn] = [anchorColumnIndex, targetColumnIndex].sort((first, second) => first - second);
  for (let rowIndex = firstRow; rowIndex <= lastRow; rowIndex += 1) {
    for (let columnIndex = firstColumn; columnIndex <= lastColumn; columnIndex += 1) {
      state.selectedCells.add(getCellSelectionKey(state.filteredRows[rowIndex].__rowId, visibleHeaders[columnIndex]));
    }
  }
  syncCellSelectionInDom();
}

function revealActiveCell() {
  const activeCell = state.activeCell;
  if (!activeCell) {
    return;
  }
  const tabId = tabsState.activeTabId;
  const renderPassId = renderState.renderPassId;

  if (state.virtualizedRendering && !state.groupByColumns.length) {
    const rowIndex = state.filteredRows.findIndex((row) => row.__rowId === activeCell.rowId);
    if (rowIndex >= 0) {
      tableScroll.scrollTop = Math.max(0, rowIndex * virtualState.rowHeight - virtualState.rowHeight * 2);
      renderVirtualizedRows();
    }
  }

  requestAnimationFrame(() => {
    if (tabId !== tabsState.activeTabId || renderPassId !== renderState.renderPassId) {
      return;
    }
    const cell = dataTable.querySelector(
      `td[data-row-id="${activeCell.rowId}"][data-header="${CSS.escape(activeCell.header)}"]`
    );
    cell?.scrollIntoView({ behavior: "auto", block: "nearest", inline: "nearest" });
  });
}

function moveActiveCellSelection(key, extendRange) {
  const activeCell = state.activeCell;
  if (!activeCell || !state.headers.length) {
    return false;
  }

  const visibleHeaders = getVisibleHeaders();
  const rowIndex = state.filteredRows.findIndex((row) => row.__rowId === activeCell.rowId);
  const columnIndex = visibleHeaders.indexOf(activeCell.header);
  if (rowIndex < 0 || columnIndex < 0) {
    return false;
  }

  const rowDelta = key === "ArrowUp" ? -1 : key === "ArrowDown" ? 1 : 0;
  const columnDelta = key === "ArrowLeft" ? -1 : key === "ArrowRight" ? 1 : 0;
  const nextRowIndex = Math.max(0, Math.min(state.filteredRows.length - 1, rowIndex + rowDelta));
  const nextColumnIndex = Math.max(0, Math.min(visibleHeaders.length - 1, columnIndex + columnDelta));
  const target = {
    rowId: state.filteredRows[nextRowIndex].__rowId,
    header: visibleHeaders[nextColumnIndex]
  };

  state.activeCell = target;
  if (extendRange && state.cellSelectionAnchor) {
    selectCellRange(state.cellSelectionAnchor, target);
  } else {
    state.selectedCells = new Set([getCellSelectionKey(target.rowId, target.header)]);
    state.cellSelectionAnchor = target;
    syncCellSelectionInDom();
  }

  revealActiveCell();
  return true;
}

function onDataTableClick(event) {
  const cell = event.target.closest("td[data-row-id][data-header]");
  if (!cell) {
    return;
  }

  if (cellSelectionDragState.suppressClick) {
    cellSelectionDragState.suppressClick = false;
    return;
  }

  const rowId = cell.dataset.rowId;
  const header = cell.dataset.header;
  if (!rowId || !header) {
    return;
  }

  const target = { rowId, header };
  const isMultiModifier = event.ctrlKey || event.metaKey;

  if (isMultiModifier) {
    const key = getCellSelectionKey(rowId, header);
    if (state.selectedCells.has(key)) {
      state.selectedCells.delete(key);
    } else {
      state.selectedCells.add(key);
    }
    state.cellSelectionAnchor = target;
    state.activeCell = target;
    syncCellSelectionInDom();
    return;
  }

  if (!event.shiftKey || !state.cellSelectionAnchor) {
    state.selectedCells = new Set([getCellSelectionKey(rowId, header)]);
    state.cellSelectionAnchor = target;
    state.activeCell = target;
    syncCellSelectionInDom();
    return;
  }

  state.activeCell = target;
  selectCellRange(state.cellSelectionAnchor, state.activeCell);
}

function onDataTableCellMouseDown(event) {
  if (event.button !== 0 || event.shiftKey || event.ctrlKey || event.metaKey) {
    return;
  }

  const cell = event.target.closest("td[data-row-id][data-header]");
  if (!cell) {
    return;
  }

  const anchor = { rowId: cell.dataset.rowId, header: cell.dataset.header };
  if (!anchor.rowId || !anchor.header) {
    return;
  }

  // preventDefault below stops focus moving, so release any input still holding it
  // (otherwise Ctrl+C is treated as typing and the cell copy is skipped).
  if (isEditableTarget(document.activeElement)) {
    document.activeElement.blur();
  }

  state.selectedCells = new Set([getCellSelectionKey(anchor.rowId, anchor.header)]);
  state.cellSelectionAnchor = anchor;
  state.activeCell = anchor;
  cellSelectionDragState.active = true;
  cellSelectionDragState.anchor = anchor;
  cellSelectionDragState.moved = false;
  cellSelectionDragState.suppressClick = false;
  syncCellSelectionInDom();
  event.preventDefault();
}

function onCellSelectionDragMove(event) {
  if (!cellSelectionDragState.active) {
    return;
  }

  const cell = document.elementFromPoint(event.clientX, event.clientY)?.closest("td[data-row-id][data-header]");
  if (!cell) {
    return;
  }

  const target = { rowId: cell.dataset.rowId, header: cell.dataset.header };
  if (!target.rowId || !target.header) {
    return;
  }

  if (target.rowId !== cellSelectionDragState.anchor.rowId || target.header !== cellSelectionDragState.anchor.header) {
    cellSelectionDragState.moved = true;
  }
  state.activeCell = target;
  selectCellRange(cellSelectionDragState.anchor, target);
}

function onCellSelectionDragEnd() {
  if (!cellSelectionDragState.active) {
    return;
  }

  cellSelectionDragState.suppressClick = cellSelectionDragState.moved;
  cellSelectionDragState.active = false;
  cellSelectionDragState.anchor = null;
}

function onDataTableContextMenu(event) {
  const fieldCell = event.target.closest("td[data-row-id][data-header]");
  if (fieldCell) {
    event.preventDefault();
    event.stopPropagation();
    showFieldContextMenu(
      {
        header: fieldCell.dataset.header || "",
        rowId: fieldCell.dataset.rowId || "",
        value: fieldCell.textContent || ""
      },
      event.clientX,
      event.clientY
    );
    return;
  }

  const rowNumberCell = event.target.closest("td.row-number-cell");
  if (rowNumberCell) {
    const row = rowNumberCell.parentElement;
    const rowId = row?.querySelector("td[data-row-id]")?.dataset?.rowId || "";
    if (!rowId) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    openRowDetailsOverlay(rowId);
    return;
  }

  const headerCell = event.target.closest("th[data-header]");
  if (headerCell) {
    onColumnHeaderContextMenu(event, headerCell.dataset.header || "");
  }
}

function openCellOverlay({ header, value, rowIndex }) {
  const rowLabel = Number.isFinite(rowIndex) && rowIndex > 0 ? `Row ${rowIndex}` : "Row";
  const titleText = `${rowLabel} - ${header || "Field"}`;
  if (!helpOverlay.classList.contains("hidden")) {
    closeHelpOverlay();
  }
  cellOverlayTitle.textContent = titleText;
  cellOverlayMeta.textContent = "";
  renderCellOverlayValue(value);
  cellOverlay.classList.remove("hidden");
  cellOverlayCloseBtn.focus();
}

function closeCellOverlay() {
  cellOverlay.classList.add("hidden");
}

function onCellOverlayClick(event) {
  if (event.target === cellOverlay) {
    closeCellOverlay();
  }
}

function closeColumnStatsOverlay() {
  columnStatsOverlay.classList.add("hidden");
}

function onColumnStatsOverlayClick(event) {
  if (event.target === columnStatsOverlay) {
    closeColumnStatsOverlay();
  }
}

function closeRowDetailsOverlay() {
  rowDetailsOverlay.classList.add("hidden");
  delete rowDetailsOverlay.dataset.rowId;
  syncRowDetailsTriggers();
}

function closeDataProfilePane() {
  onActivityResizeStop();
  cancelActivitySelection();
  hideActivityTooltip();
  const wasVisible = !dataProfileActivity.classList.contains("hidden");
  dataProfilePane.classList.add("hidden");
  dataProfileActivity.classList.add("hidden");
  if (wasVisible && virtualState.scrollListenerAttached) {
    onVirtualScroll();
  }
}

function getActivityResizeLimits() {
  const min = 140;
  const tableContent = document.querySelector(".table-content");
  const available = dataProfileActivity.getBoundingClientRect().height + tableContent.getBoundingClientRect().height - 80;
  return { min, max: Math.max(min, Math.floor(Math.min(tableZone.clientHeight * 0.65, available))) };
}

function updateActivityResizeHandle() {
  if (dataProfileActivity.classList.contains("hidden")) {
    return;
  }
  const { min, max } = getActivityResizeLimits();
  dataProfileActivityResizeHandle.setAttribute("aria-valuemin", String(min));
  dataProfileActivityResizeHandle.setAttribute("aria-valuemax", String(max));
  dataProfileActivityResizeHandle.setAttribute("aria-valuenow", String(Math.round(dataProfileActivity.getBoundingClientRect().height)));
}

function setActivityHeight(height) {
  const { min, max } = getActivityResizeLimits();
  dataProfileActivity.style.height = `${Math.round(Math.max(min, Math.min(max, height)))}px`;
  const activeTab = getActiveTabRecord();
  if (activeTab) {
    activeTab.activityHeight = dataProfileActivity.style.height;
  }
  updateActivityResizeHandle();
  if (virtualState.scrollListenerAttached) {
    onVirtualScroll();
  }
}

function onActivityResizeStart(event) {
  if (event.button !== 0 || activityResizeState.active) {
    return;
  }
  event.preventDefault();
  hideActivityTooltip();
  activityResizeState.active = true;
  activityResizeState.pointerId = event.pointerId;
  activityResizeState.startY = event.clientY;
  activityResizeState.startHeight = dataProfileActivity.getBoundingClientRect().height;
  dataProfileActivityResizeHandle.setPointerCapture(event.pointerId);
  document.body.style.cursor = "ns-resize";
  document.body.style.userSelect = "none";
}

function onActivityResizeMove(event) {
  if (activityResizeState.active && event.pointerId === activityResizeState.pointerId) {
    setActivityHeight(activityResizeState.startHeight + activityResizeState.startY - event.clientY);
  }
}

function onActivityResizeStop(event) {
  if (!activityResizeState.active || (event && event.pointerId !== activityResizeState.pointerId)) {
    return;
  }
  const pointerId = activityResizeState.pointerId;
  activityResizeState.active = false;
  activityResizeState.pointerId = null;
  if (dataProfileActivityResizeHandle.hasPointerCapture(pointerId)) {
    dataProfileActivityResizeHandle.releasePointerCapture(pointerId);
  }
  document.body.style.cursor = "";
  document.body.style.userSelect = "";
}

function onActivityResizeKeyDown(event) {
  const height = dataProfileActivity.getBoundingClientRect().height;
  const { min, max } = getActivityResizeLimits();
  const step = event.shiftKey ? 50 : 10;
  let nextHeight;
  if (event.key === "ArrowUp") {
    nextHeight = height + step;
  } else if (event.key === "ArrowDown") {
    nextHeight = height - step;
  } else if (event.key === "Home") {
    nextHeight = min;
  } else if (event.key === "End") {
    nextHeight = max;
  } else {
    return;
  }
  event.preventDefault();
  setActivityHeight(nextHeight);
}

function closeDocumentPanes() {
  closeRowDetailsOverlay();
  closeDataProfilePane();
  closeCellOverlay();
  closeColumnStatsOverlay();
  closeHelpOverlay();
  entropyController?.close();
}

function getDataProfileColumn(header) {
  const values = state.rows.map((row) => String(row[header] ?? ""));
  const nonEmptyValues = values.filter((value) => value.trim());
  const numericValues = nonEmptyValues.filter(isNumericLike).map(Number);
  const timestampValues = nonEmptyValues.map(parseTimestampValue).filter((value) => value !== null);
  const valueCounts = new Map();

  values.forEach((value) => valueCounts.set(value, (valueCounts.get(value) || 0) + 1));

  const type = timestampValues.length === nonEmptyValues.length && nonEmptyValues.length
    ? "datetime"
    : numericValues.length === nonEmptyValues.length && nonEmptyValues.length
      ? "number"
      : "text";
  const topValues = Array.from(valueCounts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 10)
    .map(([value, count]) => ({ value, count }));

  return {
    header,
    type,
    emptyCount: values.length - nonEmptyValues.length,
    distinctCount: valueCounts.size,
    numericValues,
    timestampValues,
    topValues
  };
}

function formatDataProfileRange(values, type) {
  if (!values.length) {
    return "";
  }
  let min = values[0];
  let max = values[0];
  values.forEach((value) => {
    min = Math.min(min, value);
    max = Math.max(max, value);
  });
  if (type === "datetime") {
    return `${new Date(min).toLocaleString()} - ${new Date(max).toLocaleString()}`;
  }
  return `${min} - ${max}`;
}

function renderDataProfileColumns() {
  const query = dataProfileSearch.value.trim().toLowerCase();
  dataProfileColumnList.innerHTML = "";

  dataProfileState.columnProfiles
    .filter((profile) => profile.header.toLowerCase().includes(query))
    .forEach((profile) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "data-profile-column";
      button.dataset.header = profile.header;
      button.setAttribute("role", "option");
      button.setAttribute("aria-selected", String(profile.header === dataProfileState.selectedHeader));

      const type = document.createElement("span");
      type.textContent = profile.type === "number" ? "#" : profile.type === "datetime" ? "◷" : "T";
      const details = document.createElement("span");
      const name = document.createElement("span");
      name.className = "data-profile-column-name";
      name.textContent = profile.header;
      const summary = document.createElement("span");
      summary.className = "data-profile-column-summary";
      summary.textContent = `${profile.type} · ${formatStatCount(profile.distinctCount)} unique`;
      details.append(name, summary);
      button.append(type, details);
      dataProfileColumnList.appendChild(button);
    });
}

function renderDataProfileDetail() {
  const profile = dataProfileState.columnProfiles.find(({ header }) => header === dataProfileState.selectedHeader);
  dataProfileTopValues.innerHTML = "";
  if (!profile) {
    dataProfileColumnTitle.textContent = "No matching column";
    dataProfileColumnMeta.textContent = "";
    return;
  }

  const rangeValues = profile.type === "number" ? profile.numericValues : profile.timestampValues;
  const range = (profile.type === "number" || profile.type === "datetime")
    ? ` · Range: ${formatDataProfileRange(rangeValues, profile.type)}`
    : "";
  dataProfileColumnTitle.textContent = profile.header;
  dataProfileColumnMeta.textContent = `${profile.type} · ${formatStatCount(profile.distinctCount)} unique · ${formatStatCount(profile.emptyCount)} empty${range}`;

  profile.topValues.forEach(({ value, count }) => {
    const item = document.createElement("li");
    item.textContent = `${formatTopValueDisplay(value)} - ${formatStatCount(count)} (${formatStatPercent(count, state.rows.length)})`;
    dataProfileTopValues.appendChild(item);
  });
}

function onDataProfileColumnClick(event) {
  const button = event.target.closest("button[data-header]");
  if (!button) {
    return;
  }
  dataProfileState.selectedHeader = button.dataset.header || "";
  renderDataProfileColumns();
  renderDataProfileDetail();
}

function formatActivityValue(value) {
  return value === "" ? "(empty)" : JSON.stringify(value);
}

function formatActivityTime(timestamp) {
  const date = new Date(timestamp);
  if (dataProfileActivityTimezone.value === "utc") {
    return `${date.toISOString().slice(0, 19).replace("T", " ")} UTC`;
  }

  const pad = (value) => String(value).padStart(2, "0");
  const offset = -date.getTimezoneOffset();
  const offsetText = `${offset < 0 ? "-" : "+"}${pad(Math.floor(Math.abs(offset) / 60))}:${pad(Math.abs(offset) % 60)}`;
  return `${String(date.getFullYear()).padStart(4, "0")}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())} UTC${offsetText}`;
}

function hideActivityTooltip() {
  if (activeActivityTooltipColumn) {
    activeActivityTooltipColumn.removeAttribute("aria-describedby");
    activeActivityTooltipColumn = null;
  }
  dataProfileActivityTooltip.classList.add("hidden");
}

function showActivityTooltip(column, x, y) {
  const data = activityColumnData.get(column);
  if (!data) {
    return;
  }

  if (activeActivityTooltipColumn !== column) {
    hideActivityTooltip();
    activeActivityTooltipColumn = column;
    column.setAttribute("aria-describedby", dataProfileActivityTooltip.id);
    dataProfileActivityTooltipTime.textContent = data.label;
    const operationLabel = dataProfileActivityOperation.selectedOptions[0]?.textContent || "Count rows";
    dataProfileActivityTooltipTotal.textContent = `${operationLabel}: ${formatActivityAggregate(data.entry.total)}`;
    dataProfileActivityTooltipValues.replaceChildren();

    if (data.groupHeader !== null) {
      const field = document.createElement("strong");
      field.textContent = data.groupHeader;
      dataProfileActivityTooltipValues.appendChild(field);
      data.entry.counts.forEach((count, value) => {
        const row = document.createElement("div");
        row.className = "data-profile-activity-tooltip-row";
        const swatch = document.createElement("span");
        swatch.className = "data-profile-activity-swatch";
        swatch.style.setProperty("--activity-color", data.series.get(value));
        swatch.setAttribute("aria-hidden", "true");
        const name = document.createElement("span");
        name.className = "data-profile-activity-tooltip-value";
        name.textContent = formatActivityValue(value);
        const valueCount = document.createElement("strong");
        valueCount.textContent = operationLabel === "Count rows" || operationLabel === "Count distinct"
          ? formatStatCount(count)
          : formatActivityAggregate(count);
        row.append(swatch, name, valueCount);
        dataProfileActivityTooltipValues.appendChild(row);
      });
    }

    dataProfileActivityTooltipValues.scrollTop = 0;
    dataProfileActivityTooltipHint.classList.add("hidden");
    dataProfileActivityTooltip.classList.remove("hidden");
    if (dataProfileActivityTooltipValues.scrollHeight > dataProfileActivityTooltipValues.clientHeight) {
      dataProfileActivityTooltipHint.classList.remove("hidden");
    }
  }

  const rect = dataProfileActivityTooltip.getBoundingClientRect();
  const margin = 8;
  const offset = 14;
  const left = Math.max(margin, Math.min(x + offset, window.innerWidth - rect.width - margin));
  const top = y + offset + rect.height <= window.innerHeight - margin
    ? y + offset
    : Math.max(margin, y - rect.height - offset);
  dataProfileActivityTooltip.style.left = `${left}px`;
  dataProfileActivityTooltip.style.top = `${top}px`;
}

function getActivityBucketAtPoint(x, y) {
  const column = document.elementFromPoint(x, y)?.closest(".data-profile-activity-column");
  if (column && dataProfileActivityChart.contains(column)) {
    return activityColumnData.get(column).timestamp;
  }
  const rect = dataProfileActivityChart.getBoundingClientRect();
  const { start, end } = dataProfileState.activityRange;
  const interval = Number(dataProfileActivityInterval.value);
  const position = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
  const timestamp = Math.min(end - 1, start + position * (end - start));
  return Math.floor(timestamp / interval) * interval;
}

function updateActivitySelection(bucket) {
  const { start, end } = dataProfileState.activityRange;
  const interval = Number(dataProfileActivityInterval.value);
  const first = Math.max(start, Math.min(activitySelectionState.startBucket, bucket));
  const last = Math.min(end, Math.max(activitySelectionState.startBucket, bucket) + interval);
  dataProfileActivitySelection.style.left = `${(first - start) / (end - start) * 100}%`;
  dataProfileActivitySelection.style.width = `${(last - first) / (end - start) * 100}%`;
  dataProfileActivitySelection.classList.remove("hidden");
}

function onActivitySelectionStart(event) {
  if (event.button !== 0 || activitySelectionState.active || !dataProfileState.activityRange) {
    return;
  }
  event.preventDefault();
  hideActivityTooltip();
  activitySelectionState.active = true;
  activitySelectionState.pointerId = event.pointerId;
  activitySelectionState.startBucket = getActivityBucketAtPoint(event.clientX, event.clientY);
  dataProfileActivityChart.setPointerCapture(event.pointerId);
  updateActivitySelection(activitySelectionState.startBucket);
}

function cancelActivitySelection(event) {
  if (!activitySelectionState.active || (event && event.pointerId !== activitySelectionState.pointerId)) {
    return;
  }
  const pointerId = activitySelectionState.pointerId;
  activitySelectionState.active = false;
  activitySelectionState.pointerId = null;
  dataProfileActivitySelection.classList.add("hidden");
  if (dataProfileActivityChart.hasPointerCapture(pointerId)) {
    dataProfileActivityChart.releasePointerCapture(pointerId);
  }
}

function zoomActivityToBuckets(firstBucket, lastBucket) {
  let start = Math.min(firstBucket, lastBucket);
  let end = Math.max(firstBucket, lastBucket) + Number(dataProfileActivityInterval.value);
  const previous = dataProfileState.activityZoom;
  if (previous) {
    start = Math.max(start, previous.start);
    end = Math.min(end, previous.end);
  }
  const zoom = {
    start,
    end,
    timestampHeader: dataProfileState.timestampHeader,
    sqliteTableName: state.sqliteTableName,
    xlsxSheetName: state.xlsxSheetName
  };
  dataProfileState.activityZoom = zoom;
  const activeTab = getActiveTabRecord();
  if (activeTab) {
    activeTab.activityZoom = { ...zoom };
  }
  renderDataProfileActivity();
}

function onActivitySelectionEnd(event) {
  if (!activitySelectionState.active || event.pointerId !== activitySelectionState.pointerId) {
    return;
  }
  const start = activitySelectionState.startBucket;
  const end = getActivityBucketAtPoint(event.clientX, event.clientY);
  cancelActivitySelection();
  zoomActivityToBuckets(start, end);
}

function resetActivityZoom() {
  dataProfileState.activityZoom = null;
  const activeTab = getActiveTabRecord();
  if (activeTab) {
    activeTab.activityZoom = null;
  }
  renderDataProfileActivity();
}

function onActivityChartPointerMove(event) {
  if (activitySelectionState.active) {
    if (event.pointerId === activitySelectionState.pointerId) {
      updateActivitySelection(getActivityBucketAtPoint(event.clientX, event.clientY));
    }
    return;
  }
  const column = event.target.closest(".data-profile-activity-column");
  if (column && dataProfileActivityChart.contains(column)) {
    showActivityTooltip(column, event.clientX, event.clientY);
  } else {
    hideActivityTooltip();
  }
}

function onActivityChartFocus(event) {
  const column = event.target.closest(".data-profile-activity-column");
  if (column && dataProfileActivityChart.contains(column)) {
    const rect = column.getBoundingClientRect();
    showActivityTooltip(column, rect.left + rect.width / 2, rect.top);
  }
}

function onActivityTooltipWheel(event) {
  if (dataProfileActivityTooltip.classList.contains("hidden")
    || dataProfileActivityTooltipValues.scrollHeight <= dataProfileActivityTooltipValues.clientHeight) {
    return;
  }
  event.preventDefault();
  const scale = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
    : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? dataProfileActivityTooltipValues.clientHeight : 1;
  dataProfileActivityTooltipValues.scrollTop += event.deltaY * scale;
}

function onActivityTooltipKeyDown(event) {
  const column = event.target.closest(".data-profile-activity-column");
  if (column && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    const data = activityColumnData.get(column);
    zoomActivityToBuckets(data.timestamp, data.timestamp);
    dataProfileActivityChart.querySelector(".data-profile-activity-column")?.focus({ preventScroll: true });
    return;
  }
  if (!["PageUp", "PageDown"].includes(event.key) || dataProfileActivityTooltip.classList.contains("hidden")) {
    return;
  }
  if (dataProfileActivityTooltipValues.scrollHeight > dataProfileActivityTooltipValues.clientHeight) {
    event.preventDefault();
    dataProfileActivityTooltipValues.scrollTop += dataProfileActivityTooltipValues.clientHeight * (event.key === "PageUp" ? -1 : 1);
  }
}

function syncColumnChartToolbarButton() {
  if (!columnChartToggleBtn) {
    return;
  }
  const hasValidTimestamp = Boolean(state.datetimeHeaders?.length);
  columnChartToggleBtn.classList.toggle("hidden", !hasValidTimestamp);
  if (!hasValidTimestamp) {
    columnChartToggleBtn.setAttribute("aria-expanded", "false");
  }
}

function toggleColumnChart() {
  if (!state.datetimeHeaders?.length) {
    return;
  }

  const willShow = dataProfileActivity.classList.contains("hidden");
  if (willShow) {
    dataProfileActivity.classList.remove("hidden");
    columnChartToggleBtn.setAttribute("aria-expanded", "true");
    prepareDataProfileActivityControls();
    renderDataProfileActivity();
    updateActivityResizeHandle();
  } else {
    dataProfileActivity.classList.add("hidden");
    columnChartToggleBtn.setAttribute("aria-expanded", "false");
    hideActivityTooltip();
  }
}

function prepareDataProfileActivityControls() {
  if (!dataProfileActivityField || !dataProfileActivityOperation || !dataProfileActivityValue) {
    return;
  }

  const dateProfile = dataProfileState.columnProfiles.find(({ header }) => header === state.datetimeHeaders[0])
    || dataProfileState.columnProfiles.find(({ type }) => type === "datetime");
  dataProfileState.timestampHeader = dateProfile?.header || state.datetimeHeaders[0] || "";

  dataProfileActivityField.replaceChildren();
  const allRows = document.createElement("option");
  allRows.value = "";
  allRows.textContent = "All rows";
  dataProfileActivityField.appendChild(allRows);
  state.headers.forEach((header, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = header;
    dataProfileActivityField.appendChild(option);
  });
  if (!dataProfileActivityField.querySelector(`option[value="${dataProfileActivityField.value}"]`)) {
    dataProfileActivityField.value = "";
  }

  dataProfileActivityValue.replaceChildren();
  state.headers.forEach((header, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = header;
    dataProfileActivityValue.appendChild(option);
  });
  if (!dataProfileActivityValue.querySelector(`option[value="${dataProfileActivityValue.value}"]`)) {
    dataProfileActivityValue.value = state.headers.length ? "0" : "";
  }
  syncDataProfileActivityValueControl();
}

function syncDataProfileActivityValueControl() {
  if (!dataProfileActivityOperation || !dataProfileActivityValue) {
    return;
  }
  const operation = dataProfileActivityOperation.value;
  const needsValue = operation !== "count";
  dataProfileActivityValue.disabled = !needsValue;

  const selectedValue = dataProfileActivityValue.value;
  dataProfileActivityValue.replaceChildren();
  const numericOperations = ["sum", "average", "minimum", "maximum", "median"];
  state.headers.forEach((header, index) => {
    if (numericOperations.includes(operation)) {
      const profile = getDataProfileColumn(header);
      if (profile.type !== "number" && profile.numericValues.length === 0) {
        return;
      }
    }
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = header;
    dataProfileActivityValue.appendChild(option);
  });
  if ([...dataProfileActivityValue.options].some((option) => option.value === selectedValue)) {
    dataProfileActivityValue.value = selectedValue;
  } else if (dataProfileActivityValue.options.length) {
    dataProfileActivityValue.value = dataProfileActivityValue.options[0].value;
  }
}

function formatActivityAggregate(value) {
  if (!Number.isFinite(value)) {
    return "0";
  }
  return value.toLocaleString(undefined, { maximumFractionDigits: 6 });
}

function parseActivityNumber(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim().replace(/,/g, "");
  if (!trimmed) {
    return null;
  }
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

function aggregateActivityStats(stats, operation) {
  if (operation === "count") {
    return stats.count;
  }
  if (operation === "count-distinct") {
    return stats.distinct.size;
  }
  if (operation === "sum") {
    return stats.sum;
  }
  if (operation === "average") {
    return stats.numericCount ? stats.sum / stats.numericCount : 0;
  }
  if (operation === "minimum") {
    return stats.min === null ? 0 : stats.min;
  }
  if (operation === "maximum") {
    return stats.max === null ? 0 : stats.max;
  }
  if (operation === "median") {
    if (!stats.values.length) {
      return 0;
    }
    const values = [...stats.values].sort((left, right) => left - right);
    const middle = Math.floor(values.length / 2);
    return values.length % 2
      ? values[middle]
      : (values[middle - 1] + values[middle]) / 2;
  }
  return stats.count;
}

function renderDataProfileActivity() {
  cancelActivitySelection();
  hideActivityTooltip();
  const timestampHeader = dataProfileState.timestampHeader;
  dataProfileActivity.classList.toggle("hidden", !timestampHeader);
  dataProfileActivitySelection.classList.add("hidden");
  dataProfileActivityChart.classList.remove("has-highlight");
  dataProfileActivityChart.replaceChildren(dataProfileActivitySelection);
  dataProfileActivityAxis.replaceChildren();
  dataProfileActivityLegend.replaceChildren();
  dataProfileState.activityRange = null;
  if (!timestampHeader) {
    return;
  }

  const zoom = dataProfileState.activityZoom;
  const fieldIndex = dataProfileActivityField.value;
  const groupHeader = fieldIndex === "" ? null : state.headers[Number(fieldIndex)];
  const operation = dataProfileActivityOperation.value;
  const valueIndex = dataProfileActivityValue.value;
  const valueHeader = valueIndex === "" ? null : state.headers[Number(valueIndex)];
  const needsNumericValue = ["sum", "average", "minimum", "maximum", "median"].includes(operation);
  const needsValue = operation === "count-distinct" || needsNumericValue;
  const intervalSelection = dataProfileActivityInterval.value;
  const validTimestamps = [];
  state.rows.forEach((row) => {
    const timestamp = parseTimestampValue(row[timestampHeader]);
    if (timestamp !== null && (!zoom || (timestamp >= zoom.start && timestamp < zoom.end))) {
      validTimestamps.push(timestamp);
    }
  });
  validTimestamps.sort((left, right) => left - right);
  const rangeMs = validTimestamps.length
    ? validTimestamps[validTimestamps.length - 1] - validTimestamps[0]
    : 0;
  const intervalCandidates = [1000, 5000, 30000, 60000, 300000, 900000, 1800000, 3600000, 21600000, 43200000, 86400000, 604800000];
  const interval = intervalSelection === "auto"
    ? intervalCandidates.find((candidate) => rangeMs / candidate <= 80) || 604800000
    : Number(intervalSelection);
  const buckets = new Map();
  const series = new Map();
  const allSeries = new Map();
  const segmentsByValue = new Map();
  let skipped = 0;
  let peak = 0;

  const createStats = () => ({
    count: 0,
    numericCount: 0,
    sum: 0,
    min: null,
    max: null,
    values: [],
    distinct: new Set()
  });

  state.rows.forEach((row) => {
    const timestamp = parseTimestampValue(row[timestampHeader]);
    if (timestamp === null) {
      skipped += 1;
      return;
    }

    const category = groupHeader === null ? null : String(row[groupHeader] ?? "");
    if (!allSeries.has(category)) {
      const hue = (allSeries.size * 137.508) % 360;
      allSeries.set(category, `hsl(${hue} 65% 48%)`);
    }
    if (zoom && (timestamp < zoom.start || timestamp >= zoom.end)) {
      return;
    }

    const bucket = Math.floor(timestamp / interval) * interval;
    if (!series.has(category)) {
      series.set(category, allSeries.get(category));
    }
    if (!buckets.has(bucket)) {
      buckets.set(bucket, { total: 0, counts: new Map(), stats: createStats(), categoryStats: new Map() });
    }

    const entry = buckets.get(bucket);
    if (!entry.categoryStats.has(category)) {
      entry.categoryStats.set(category, createStats());
    }

    const categoryStats = entry.categoryStats.get(category);
    categoryStats.count += 1;
    entry.stats.count += 1;

    if (operation === "count-distinct" && needsValue && valueHeader !== null) {
      const distinctValue = String(row[valueHeader] ?? "");
      categoryStats.distinct.add(distinctValue);
      entry.stats.distinct.add(distinctValue);
    } else if (needsNumericValue && valueHeader !== null) {
      const numericValue = parseActivityNumber(row[valueHeader]);
      if (numericValue !== null) {
        categoryStats.numericCount += 1;
        categoryStats.values.push(numericValue);
        categoryStats.sum += numericValue;
        categoryStats.min = categoryStats.min === null ? numericValue : Math.min(categoryStats.min, numericValue);
        categoryStats.max = categoryStats.max === null ? numericValue : Math.max(categoryStats.max, numericValue);

        entry.stats.numericCount += 1;
        entry.stats.values.push(numericValue);
        entry.stats.sum += numericValue;
        entry.stats.min = entry.stats.min === null ? numericValue : Math.min(entry.stats.min, numericValue);
        entry.stats.max = entry.stats.max === null ? numericValue : Math.max(entry.stats.max, numericValue);
      }
    }

    entry.counts.clear();
  });

  buckets.forEach((entry) => {
    entry.stats.count = 0;
    entry.categoryStats.forEach((stats, category) => {
      const numericCount = operation === "count" ? stats.count : stats.numericCount || stats.count;
      const aggregate = aggregateActivityStats(stats, operation);
      entry.counts.set(category, aggregate);
      entry.stats.count += numericCount;
    });

    entry.total = aggregateActivityStats(entry.stats, operation);
    peak = Math.max(peak, Math.abs(entry.total));
  });

  const intervalLabel = dataProfileActivityInterval.selectedOptions[0].textContent;
  const zoomText = zoom ? `${formatActivityTime(zoom.start)} to ${formatActivityTime(zoom.end)} (end exclusive)` : "";
  dataProfileActivityZoomLabel.textContent = zoom ? `Zoom: ${zoomText}` : "Drag to zoom";
  dataProfileActivityZoomLabel.title = zoom ? zoomText : "Drag across the timeline or press Enter on a column to zoom.";
  dataProfileActivityResetZoom.classList.toggle("hidden", !zoom);
  const displayTimezone = dataProfileActivityTimezone.value === "utc" ? "UTC" : "local";
  const operationLabel = dataProfileActivityOperation.selectedOptions[0]?.textContent || "Count rows";
  const peakLabel = operation === "count" || operation === "count-distinct"
    ? formatStatCount(peak)
    : formatActivityAggregate(peak);
  const description = `${timestampHeader} · ${intervalLabel} bins (UTC, epoch-aligned) · Display: ${displayTimezone} time · ${zoom ? `Zoom: ${zoomText}` : "All rows"} · ${operationLabel} peak: ${peakLabel} · Spacing reflects elapsed time; the axis end is exclusive. Drag across the timeline or press Enter on a column to zoom.`;
  dataProfileActivityTitle.title = description;
  dataProfileActivityChart.setAttribute("aria-label", `Activity chart: ${description}`);
  dataProfileActivityWarning.textContent = skipped ? `${formatStatCount(skipped)} row${skipped === 1 ? "" : "s"} without a valid timestamp omitted` : "";
  dataProfileActivityWarning.classList.toggle("hidden", !skipped);

  const sortedBuckets = Array.from(buckets.entries()).sort((a, b) => a[0] - b[0]);
  if (dataProfileActivitySummary) {
    const bucketCount = sortedBuckets.length;
    dataProfileActivitySummary.textContent = `${formatStatCount(bucketCount)} bucket${bucketCount === 1 ? "" : "s"} · ${operationLabel} peak ${formatActivityAggregate(peak)}`;
  }

  const range = zoom || (sortedBuckets.length
    ? { start: sortedBuckets[0][0], end: sortedBuckets[sortedBuckets.length - 1][0] + interval }
    : null);
  dataProfileState.activityRange = range;
  sortedBuckets.forEach(([timestamp, entry]) => {
    const partial = zoom && (timestamp < zoom.start || timestamp + interval > zoom.end);
    const label = `${formatActivityTime(timestamp)}${partial ? " (partial interval)" : ""}`;
    const column = document.createElement("div");
    column.className = "data-profile-activity-column";
    const columnStart = Math.max(timestamp, range.start);
    const columnEnd = Math.min(timestamp + interval, range.end);
    column.style.left = `${(columnStart - range.start) / (range.end - range.start) * 100}%`;
    column.style.width = `${(columnEnd - columnStart) / (range.end - range.start) * 100}%`;
    column.tabIndex = 0;
    column.setAttribute("aria-label", label);
    activityColumnData.set(column, { timestamp, label, entry, groupHeader, series });

    const bar = document.createElement("div");
    bar.className = "data-profile-activity-bar";
    entry.counts.forEach((count, value) => {
      const segment = document.createElement("span");
      segment.className = "data-profile-activity-segment";
      segment.style.height = `${Math.abs(count) / peak * 100}%`;
      segment.style.setProperty("--activity-color", series.get(value));
      if (!segmentsByValue.has(value)) {
        segmentsByValue.set(value, []);
      }
      segmentsByValue.get(value).push(segment);
      bar.appendChild(segment);
    });
    column.appendChild(bar);
    dataProfileActivityChart.appendChild(column);
  });

  if (range) {
    if (!sortedBuckets.length) {
      const empty = document.createElement("span");
      empty.className = "data-profile-activity-empty";
      empty.setAttribute("role", "status");
      empty.textContent = "No activity in this range";
      dataProfileActivityChart.appendChild(empty);
    }
    [range.start, range.end].forEach((timestamp) => {
      const label = document.createElement("span");
      label.textContent = formatActivityTime(timestamp);
      dataProfileActivityAxis.appendChild(label);
    });
  }

  if (groupHeader !== null) {
    const entries = Array.from(series.entries());
    const pageSize = 8;
    const pageCount = Math.ceil(entries.length / pageSize);
    dataProfileState.activityLegendPage = Math.max(0, Math.min(dataProfileState.activityLegendPage, pageCount - 1));

    const list = document.createElement("div");
    list.className = "data-profile-activity-legend-list";
    const itemValues = new WeakMap();
    let hoveredItem = null;
    let focusedItem = null;
    let highlightedItem = null;
    const updateHighlight = () => {
      const nextItem = hoveredItem || focusedItem;
      if (highlightedItem === nextItem) {
        return;
      }
      if (highlightedItem) {
        highlightedItem.classList.remove("is-highlighted");
        segmentsByValue.get(itemValues.get(highlightedItem)).forEach((segment) => segment.classList.remove("is-highlighted"));
      }
      highlightedItem = nextItem;
      dataProfileActivityChart.classList.toggle("has-highlight", !!highlightedItem);
      list.classList.toggle("has-highlight", !!highlightedItem);
      if (highlightedItem) {
        highlightedItem.classList.add("is-highlighted");
        segmentsByValue.get(itemValues.get(highlightedItem)).forEach((segment) => segment.classList.add("is-highlighted"));
      }
    };
    const renderLegendPage = () => {
      hoveredItem = null;
      focusedItem = null;
      updateHighlight();
      list.replaceChildren();
      const start = dataProfileState.activityLegendPage * pageSize;
      entries.slice(start, start + pageSize).forEach(([value, color]) => {
        const item = document.createElement("span");
        item.className = "data-profile-activity-legend-item";
        item.tabIndex = 0;
        item.setAttribute("role", "img");
        item.setAttribute("aria-label", `${formatActivityValue(value)}; focus to highlight in the chart`);
        itemValues.set(item, value);
        item.addEventListener("mouseenter", () => {
          hoveredItem = item;
          updateHighlight();
        });
        item.addEventListener("mouseleave", () => {
          hoveredItem = null;
          updateHighlight();
        });
        item.addEventListener("focus", () => {
          focusedItem = item;
          updateHighlight();
        });
        item.addEventListener("blur", () => {
          focusedItem = null;
          updateHighlight();
        });
        const swatch = document.createElement("span");
        swatch.className = "data-profile-activity-swatch";
        swatch.style.setProperty("--activity-color", color);
        swatch.setAttribute("aria-hidden", "true");
        const text = document.createElement("span");
        text.textContent = formatActivityValue(value);
        text.title = text.textContent;
        item.append(swatch, text);
        list.appendChild(item);
      });
    };
    dataProfileActivityLegend.appendChild(list);
    renderLegendPage();

    if (pageCount > 1) {
      const navigation = document.createElement("div");
      navigation.className = "data-profile-activity-legend-navigation";
      const previous = document.createElement("button");
      previous.type = "button";
      previous.className = "tool-btn find-btn";
      previous.textContent = "‹";
      previous.setAttribute("aria-label", "Previous legend page");
      const position = document.createElement("span");
      position.setAttribute("aria-live", "polite");
      const next = document.createElement("button");
      next.type = "button";
      next.className = "tool-btn find-btn";
      next.textContent = "›";
      next.setAttribute("aria-label", "Next legend page");
      const updateNavigation = () => {
        previous.disabled = dataProfileState.activityLegendPage === 0;
        next.disabled = dataProfileState.activityLegendPage === pageCount - 1;
        position.textContent = `${dataProfileState.activityLegendPage + 1} / ${pageCount}`;
      };
      previous.addEventListener("click", () => {
        dataProfileState.activityLegendPage -= 1;
        renderLegendPage();
        updateNavigation();
      });
      next.addEventListener("click", () => {
        dataProfileState.activityLegendPage += 1;
        renderLegendPage();
        updateNavigation();
      });
      updateNavigation();
      navigation.append(previous, position, next);
      dataProfileActivityLegend.appendChild(navigation);
    }
  }
}

function openDataProfilePane(options = {}) {
  if (!state.headers.length) {
    return;
  }
  if (options.selectedHeader !== undefined) {
    dataProfileState.selectedHeader = options.selectedHeader || "";
  }
  dataProfileState.columnProfiles = state.headers.map(getDataProfileColumn);
  if (!dataProfileState.columnProfiles.some(({ header }) => header === dataProfileState.selectedHeader)) {
    dataProfileState.selectedHeader = dataProfileState.columnProfiles[0].header;
  }

  const dateProfile = dataProfileState.columnProfiles.find(({ header }) => header === state.datetimeHeaders[0])
    || dataProfileState.columnProfiles.find(({ type }) => type === "datetime");
  dataProfileState.timestampHeader = dateProfile?.header || "";
  const activeTab = getActiveTabRecord();
  const savedZoom = options.activityZoom !== undefined ? options.activityZoom : activeTab?.activityZoom;
  const matchesSource = savedZoom
    && savedZoom.timestampHeader === dataProfileState.timestampHeader
    && savedZoom.sqliteTableName === state.sqliteTableName
    && savedZoom.xlsxSheetName === state.xlsxSheetName;
  dataProfileState.activityZoom = matchesSource ? { ...savedZoom } : null;
  if (activeTab && savedZoom && !matchesSource) {
    activeTab.activityZoom = null;
  }
  dataProfileTitle.textContent = `${state.fileName || "Data"} Profile`;
  dataProfileRowCount.textContent = formatStatCount(state.rows.length);
  dataProfileTimeRange.textContent = dateProfile
    ? formatDataProfileRange(dateProfile.timestampValues, "datetime")
    : "No datetime column detected";
  dataProfileSearch.value = options.searchQuery || "";
  dataProfileActivityField.replaceChildren();
  const allRows = document.createElement("option");
  allRows.value = "";
  allRows.textContent = "All rows";
  dataProfileActivityField.appendChild(allRows);
  state.headers.forEach((header, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = header;
    dataProfileActivityField.appendChild(option);
  });
  dataProfileActivityField.value = options.activityField || "";
  dataProfileActivityOperation.value = options.activityOperation || "count";
  dataProfileActivityValue.replaceChildren();
  state.headers.forEach((header, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = header;
    dataProfileActivityValue.appendChild(option);
  });
  dataProfileActivityValue.value = options.activityValue || "";
  if (dataProfileActivityValue.value === "" && state.headers.length) {
    dataProfileActivityValue.value = "0";
  }
  syncDataProfileActivityValueControl();
  dataProfileActivityInterval.value = options.activityInterval || "3600000";
  dataProfileActivityTimezone.value = options.activityTimezone || activeTab?.activityTimezone || "utc";
  dataProfileState.activityLegendPage = options.activityLegendPage || 0;
  dataProfileActivity.style.height = options.activityHeight || getActiveTabRecord()?.activityHeight || "";
  renderDataProfileColumns();
  renderDataProfileDetail();

  closeRowDetailsOverlay();
  closeCellOverlay();
  closeColumnStatsOverlay();
  dataProfilePane.classList.remove("hidden");
  dataProfileCloseBtn.focus();
  if (virtualState.scrollListenerAttached) {
    onVirtualScroll();
  }
}

function restoreDetailPane(detailPane) {
  if (!detailPane || !state.headers.length) {
    return;
  }

  if (detailPane.type === "row-details") {
    const rowId = String(detailPane.rowId || "");
    if (!getRowById(rowId)) {
      return;
    }

    rowDetailsOverlay.style.flexBasis = detailPane.flexBasis || "";
    openRowDetailsOverlay(rowId);
    rowDetailsLog.scrollTop = Math.max(0, Number(detailPane.scrollTop) || 0);
    return;
  }

  if (detailPane.type === "data-profile") {
    openDataProfilePane({
      selectedHeader: detailPane.selectedHeader,
      searchQuery: detailPane.searchQuery,
      activityField: detailPane.activityField,
      activityOperation: detailPane.activityOperation,
      activityValue: detailPane.activityValue,
      activityInterval: detailPane.activityInterval,
      activityTimezone: detailPane.activityTimezone,
      activityLegendPage: detailPane.activityLegendPage,
      activityHeight: detailPane.activityHeight,
      activityZoom: detailPane.activityZoom
    });
    dataProfileColumnList.scrollTop = Math.max(0, Number(detailPane.columnListScrollTop) || 0);
    dataProfileTopValues.scrollTop = Math.max(0, Number(detailPane.topValuesScrollTop) || 0);
  }
}

function setRowDetailsTriggerState(button, isOpen) {
  button.setAttribute("aria-expanded", String(isOpen));
  button.title = isOpen ? "Row details open" : "Open row details";
  button.textContent = isOpen ? "\u25BE" : "\u25B8";
}

function syncRowDetailsTriggers() {
  const openRowId = rowDetailsOverlay.dataset.rowId || "";
  const isOverlayOpen = !rowDetailsOverlay.classList.contains("hidden");
  document.querySelectorAll(".row-menu-trigger").forEach((button) => {
    const isOpen = isOverlayOpen && button.dataset.rowId === openRowId;
    setRowDetailsTriggerState(button, isOpen);
    button.closest("tr").classList.toggle("row-details-open", isOpen);
  });
}

function navigateRowDetails(direction) {
  const currentRowId = rowDetailsOverlay.dataset.rowId || "";
  const currentIndex = state.visibleRowIds.indexOf(currentRowId);
  if (currentIndex < 0) {
    return;
  }

  const nextIndex = Math.max(0, Math.min(state.visibleRowIds.length - 1, currentIndex + direction));
  const nextRowId = state.visibleRowIds[nextIndex];
  if (nextRowId) {
    openRowDetailsOverlay(nextRowId);
  }
}

function getRowById(rowId) {
  if (!rowId) {
    return null;
  }
  return state.rows.find((row) => row.__rowId === rowId) || null;
}

function toLogKey(header, usedKeys) {
  const base = String(header || "field")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "") || "field";

  let key = base;
  let suffix = 2;
  while (usedKeys.has(key)) {
    key = `${base}_${suffix}`;
    suffix += 1;
  }
  usedKeys.add(key);
  return key;
}

function toLogValue(value) {
  const text = String(value || "");
  if (!text) {
    return '""';
  }

  try {
    const parsed = JSON.parse(text);
    if (parsed !== null && (Array.isArray(parsed) || typeof parsed === "object")) {
      return JSON.stringify(parsed, null, 2);
    }
  } catch {
    // Preserve ordinary text when it is not valid JSON.
  }

  if (/^[a-zA-Z0-9_./:@+\-]+$/.test(text)) {
    return text;
  }
  return JSON.stringify(text);
}

function buildRowLogText(row) {
  const parts = [];
  const usedKeys = new Set();

  state.headers.forEach((header) => {
    const rawValue = row[header];
    if (rawValue === null || rawValue === undefined || String(rawValue).trim() === "") {
      return;
    }

    const key = toLogKey(header, usedKeys);
    const value = toLogValue(rawValue);
    parts.push(`${key}=${value}`);
  });

  return parts.join("\n");
}

function highlightLogEntryText(text) {
  const tokenRegex = /([A-Za-z_][A-Za-z0-9_.-]*=)|("(?:\\.|[^"\\])*")|(\b(?:TRACE|DEBUG|INFO|WARN|ERROR|FATAL)\b)|(\b(?:true|false|null)\b)|(-?\d+(?:\.\d+)?(?:[eE][+\-]?\d+)?)|(\b\d{4}-\d{2}-\d{2}(?:[T\s]\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?(?:Z|[+\-]\d{2}:?\d{2})?)?\b)|(https?:\/\/[^\s"]+)/g;

  return renderTokenizedHtml(text, tokenRegex, (match) => {
    if (match[1]) {
      return "cell-token-key";
    }
    if (match[2]) {
      return "cell-token-string";
    }
    if (match[3]) {
      return "cell-token-boolean";
    }
    if (match[4]) {
      return "cell-token-null";
    }
    if (match[5]) {
      return "cell-token-number";
    }
    if (match[6]) {
      return "cell-token-datetime";
    }
    if (match[7]) {
      return "cell-token-url";
    }
    return "";
  });
}

function clearRowDetailsTabs() {
  rowDetailsLog.textContent = "";
  rowDetailsTitle.textContent = "Row Details";
}

function openRowDetailsOverlay(rowId) {
  const row = getRowById(rowId);
  if (!row) {
    setStatus("Could not find that row.", "warn");
    return;
  }

  const rowNumber = Number(row.__sourceIndex) + 1;
  const logText = buildRowLogText(row);
  rowDetailsOverlay.dataset.rowId = rowId;
  rowDetailsTitle.textContent = `Row ${rowNumber} Details`;
  rowDetailsLog.innerHTML = highlightLogEntryText(logText);

  if (!helpOverlay.classList.contains("hidden")) {
    closeHelpOverlay();
  }
  if (!cellOverlay.classList.contains("hidden")) {
    closeCellOverlay();
  }
  if (!columnStatsOverlay.classList.contains("hidden")) {
    closeColumnStatsOverlay();
  }
  closeDataProfilePane();

  rowDetailsOverlay.classList.remove("hidden");
  syncRowDetailsTriggers();
  rowDetailsCloseBtn.focus();
}

function formatStatCount(value) {
  return Number(value || 0).toLocaleString();
}

function formatStatPercent(part, whole) {
  if (!whole) {
    return "0.0%";
  }
  return `${((part / whole) * 100).toFixed(1)}%`;
}

function isNumericLike(value) {
  if (typeof value !== "string") {
    return false;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }

  const parsed = Number(trimmed);
  return Number.isFinite(parsed);
}

function formatTopValueDisplay(value) {
  const safe = value || "";
  if (!safe.trim()) {
    return "(blank)";
  }

  const maxLen = 120;
  if (safe.length <= maxLen) {
    return safe;
  }

  return `${safe.slice(0, maxLen)}...`;
}

function computeColumnStats(header) {
  const totalRows = state.rows.length;
  const visibleRows = state.filteredRows.length;
  const visibleValueCounts = new Map();
  const distinctValues = new Set();
  let emptyCount = 0;
  let numericCount = 0;
  let maxLength = 0;
  let minLength = Infinity;
  let nonEmptyLengthTotal = 0;
  let nonEmptyCount = 0;

  for (const row of state.rows) {
    const value = String(row[header] || "");
    const trimmed = value.trim();
    distinctValues.add(value);

    if (!trimmed) {
      emptyCount += 1;
    } else {
      nonEmptyCount += 1;
      nonEmptyLengthTotal += value.length;
      minLength = Math.min(minLength, value.length);
    }

    maxLength = Math.max(maxLength, value.length);

    if (isNumericLike(value)) {
      numericCount += 1;
    }
  }

  for (const row of state.filteredRows) {
    const value = String(row[header] || "");
    visibleValueCounts.set(value, (visibleValueCounts.get(value) || 0) + 1);
  }

  const topVisibleValues = Array.from(visibleValueCounts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 10)
    .map(([value, count]) => ({ value, count }));

  return {
    totalRows,
    visibleRows,
    emptyCount,
    distinctCount: distinctValues.size,
    numericCount,
    avgLength: nonEmptyCount ? nonEmptyLengthTotal / nonEmptyCount : 0,
    minLength: Number.isFinite(minLength) ? minLength : 0,
    maxLength,
    topVisibleValues
  };
}

function renderTopValuesList(topValues, visibleRows) {
  columnStatsTopValues.innerHTML = "";

  if (!topValues.length) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "column-stats-empty-value";
    emptyItem.textContent = "No visible values.";
    columnStatsTopValues.appendChild(emptyItem);
    return;
  }

  topValues.forEach(({ value, count }) => {
    const li = document.createElement("li");
    const pct = formatStatPercent(count, visibleRows);
    li.textContent = `${formatTopValueDisplay(value)} - ${formatStatCount(count)} (${pct})`;
    if (!value.trim()) {
      li.classList.add("column-stats-empty-value");
    }
    columnStatsTopValues.appendChild(li);
  });
}

function openColumnStatsOverlay(header) {
  if (!header || !state.headers.includes(header)) {
    return;
  }

  if (!helpOverlay.classList.contains("hidden")) {
    closeHelpOverlay();
  }
  if (!cellOverlay.classList.contains("hidden")) {
    closeCellOverlay();
  }

  const stats = computeColumnStats(header);
  columnStatsTitle.textContent = `Column Stats - ${header}`;
  columnStatsMeta.textContent = `Visible rows: ${formatStatCount(stats.visibleRows)} of ${formatStatCount(stats.totalRows)} total rows.`;
  columnStatsTotalRows.textContent = formatStatCount(stats.totalRows);
  columnStatsVisibleRows.textContent = formatStatCount(stats.visibleRows);
  columnStatsEmptyValues.textContent = `${formatStatCount(stats.emptyCount)} (${formatStatPercent(stats.emptyCount, stats.totalRows)})`;
  columnStatsDistinctValues.textContent = formatStatCount(stats.distinctCount);
  columnStatsNumericValues.textContent = `${formatStatCount(stats.numericCount)} (${formatStatPercent(stats.numericCount, stats.totalRows)})`;
  columnStatsAvgLength.textContent = stats.avgLength.toFixed(1);
  columnStatsMinLength.textContent = String(stats.minLength);
  columnStatsMaxLength.textContent = String(stats.maxLength);
  renderTopValuesList(stats.topVisibleValues, stats.visibleRows);

  columnStatsOverlay.classList.remove("hidden");
  columnStatsCloseBtn.focus();
}

function copyTextToClipboard(text) {
  if (!text) {
    setStatus("Nothing to copy.", "warn");
    return;
  }

  const clipboard = navigator.clipboard;
  if (clipboard && typeof clipboard.writeText === "function") {
    clipboard
      .writeText(text)
      .then(() => setStatus("Copied to clipboard.", "ok"))
      .catch((error) => {
        console.error(error);
        fallbackCopy(text);
        setStatus("Clipboard API blocked, copied via fallback.", "warn");
      });
    return;
  }

  fallbackCopy(text);
  setStatus("Copied to clipboard.", "ok");
}

function clampCellOverlayFontSize(size) {
  return Math.min(CELL_OVERLAY_FONT_MAX, Math.max(CELL_OVERLAY_FONT_MIN, size));
}

function applyCellOverlayFontSize(size) {
  const nextSize = clampCellOverlayFontSize(Number(size) || 12);
  cellOverlayFontSize = nextSize;
  cellOverlayValue.style.fontSize = `${nextSize}px`;
  cellFontSizeInput.value = String(nextSize);
  cellFontSizeValue.textContent = `${nextSize}px`;
}

function adjustCellOverlayFontSize(delta) {
  applyCellOverlayFontSize(cellOverlayFontSize + delta);
}

function onCellOverlayFontSizeInput(event) {
  applyCellOverlayFontSize(Number(event.target.value));
}

function applyRowDetailsFontSize(size) {
  const nextSize = clampCellOverlayFontSize(Number(size) || 12);
  rowDetailsFontSize = nextSize;
  rowDetailsLog.style.fontSize = `${nextSize}px`;
  rowFontSizeInput.value = String(nextSize);
  rowFontSizeValue.textContent = `${nextSize}px`;
}

function adjustRowDetailsFontSize(delta) {
  applyRowDetailsFontSize(rowDetailsFontSize + delta);
}

function onRowDetailsFontSizeInput(event) {
  applyRowDetailsFontSize(Number(event.target.value));
}

function onRowDetailsResizeStart(event) {
  if (!rowDetailsPanel) {
    return;
  }

  event.preventDefault();
  rowDetailsResizeState.active = true;
  rowDetailsResizeState.startX = event.clientX;
  rowDetailsResizeState.startWidth = rowDetailsPanel.getBoundingClientRect().width;
  document.body.style.cursor = "ew-resize";
  document.body.style.userSelect = "none";
}

function onRowDetailsResizeMove(event) {
  if (!rowDetailsResizeState.active || !rowDetailsPanel || !tableZone) {
    return;
  }

  const delta = rowDetailsResizeState.startX - event.clientX;
  const zoneWidth = tableZone.getBoundingClientRect().width || window.innerWidth;
  const minWidth = 280;
  const maxWidth = Math.max(minWidth, zoneWidth * 0.65);
  const nextWidth = Math.max(minWidth, Math.min(maxWidth, rowDetailsResizeState.startWidth + delta));
  rowDetailsOverlay.style.flexBasis = `${Math.round(nextWidth)}px`;
}

function onRowDetailsResizeStop() {
  if (!rowDetailsResizeState.active) {
    return;
  }

  rowDetailsResizeState.active = false;
  document.body.style.cursor = "";
  document.body.style.userSelect = "";
}

function copyRowDetailsLog() {
  copyTextToClipboard(rowDetailsLog.textContent || "");
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderTokenizedHtml(rawText, regex, classifier) {
  if (!rawText) {
    return "";
  }

  regex.lastIndex = 0;
  let cursor = 0;
  let html = "";
  let match = regex.exec(rawText);

  while (match) {
    const start = match.index;
    if (start > cursor) {
      html += escapeHtml(rawText.slice(cursor, start));
    }

    const className = classifier(match);
    const tokenText = match[0];
    if (className) {
      html += `<span class="${className}">${escapeHtml(tokenText)}</span>`;
    } else {
      html += escapeHtml(tokenText);
    }

    cursor = start + tokenText.length;
    match = regex.exec(rawText);
  }

  if (cursor < rawText.length) {
    html += escapeHtml(rawText.slice(cursor));
  }

  return html;
}

function highlightJsonText(text) {
  const tokenRegex = /("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\\"])*"\s*:?)|\btrue\b|\bfalse\b|\bnull\b|-?\d+(?:\.\d+)?(?:[eE][+\-]?\d+)?/g;

  return renderTokenizedHtml(text, tokenRegex, (match) => {
    const token = match[0];
    if (token.endsWith(":")) {
      return "cell-token-key";
    }
    if (token.startsWith('"')) {
      return "cell-token-string";
    }
    if (token === "true" || token === "false") {
      return "cell-token-boolean";
    }
    if (token === "null") {
      return "cell-token-null";
    }
    return "cell-token-number";
  });
}

function highlightPlainText(text) {
  const tokenRegex = /(https?:\/\/[^\s]+)|([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})|(\b[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b)|(\b\d{4}-\d{2}-\d{2}(?:[T\s]\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?(?:Z|[+\-]\d{2}:?\d{2})?)?\b)/gi;

  return renderTokenizedHtml(text, tokenRegex, (match) => {
    if (match[1]) {
      return "cell-token-url";
    }
    if (match[2]) {
      return "cell-token-email";
    }
    if (match[3]) {
      return "cell-token-uuid";
    }
    if (match[4]) {
      return "cell-token-datetime";
    }
    return "";
  });
}

function looksLikePowerShell(text) {
  return /(?:\$(?:[\w:]+|\{[^}\r\n]+\})\s*=(?!=))|(?:\$(?:[\w:]+|\{[^}\r\n]+\})\s+-(?:eq|ne|gt|ge|lt|le|like|match|contains|in)\b)|\b(?:Get|Set|New|Remove|Start|Stop|Invoke|Import|Export|Write|Read|Add|Clear|Select|Where|ForEach|Out|Test|Connect|Disconnect)-[A-Za-z][\w-]*\b/i.test(text);
}

function highlightPowerShellText(text) {
  const tokenRegex = /(@(['"])\r?\n[\s\S]*?^\2@)|(<#[\s\S]*?(?:#>|$)|#[^\r\n]*)|('(?:''|[^'])*'|"(?:`[\s\S]|""|[^"`])*")|(\$(?:\{[^}\r\n]+\}|[\w:]+|[?$^]))|(\[[A-Za-z_][\w.[\],]*\])|(-[A-Za-z][\w-]*)|(\b(?:function|filter|param|begin|process|end|if|else|elseif|switch|foreach|for|while|do|until|try|catch|finally|throw|return|break|continue|exit|in|class|enum|using|workflow|trap|data|dynamicparam)\b|\b[A-Za-z]+-[A-Za-z][\w-]*\b)|(\b\d+(?:\.\d+)?\b)/gim;

  return renderTokenizedHtml(text, tokenRegex, (match) => {
    if (match[1] || match[4]) {
      return "cell-token-string";
    }
    if (match[3]) {
      return "cell-token-datetime";
    }
    if (match[5]) {
      return /^\$(?:true|false|null)$/i.test(match[5]) ? "cell-token-boolean" : "cell-token-url";
    }
    if (match[6] || match[9]) {
      return "cell-token-number";
    }
    return "cell-token-key";
  });
}

function renderCellOverlayValue(rawValue) {
  const text = rawValue || "";
  if (!text) {
    cellOverlayValue.textContent = "(empty)";
    cellOverlaySyntaxHint.textContent = "Text";
    return;
  }

  const trimmed = text.trim();
  try {
    const parsed = JSON.parse(trimmed);
    if (parsed !== null && (Array.isArray(parsed) || typeof parsed === "object")) {
      const pretty = JSON.stringify(parsed, null, 2);
      cellOverlayValue.innerHTML = highlightJsonText(pretty);
      cellOverlaySyntaxHint.textContent = "JSON";
      return;
    }
  } catch {
    // Try other highlighting when input is not valid JSON.
  }

  if (looksLikePowerShell(text)) {
    cellOverlayValue.innerHTML = highlightPowerShellText(text);
    cellOverlaySyntaxHint.textContent = "PowerShell";
    return;
  }

  cellOverlayValue.innerHTML = highlightPlainText(text);
  cellOverlaySyntaxHint.textContent = "Text";
}

function onColumnHeaderContextMenu(event, header) {
  event.preventDefault();
  event.stopPropagation();
  hideFieldContextMenu();
  showColumnContextMenu(header, event.clientX, event.clientY);
}

function onRowMenuTriggerClick(event) {
  event.preventDefault();
  event.stopPropagation();
  const rowId = event.currentTarget?.dataset?.rowId || "";
  if (!rowId) {
    return;
  }
  openRowDetailsOverlay(rowId);
}

function positionContextMenu(menu, clientX, clientY) {
  const viewportPadding = 8;
  menu.style.left = `${clientX}px`;
  menu.style.top = `${clientY}px`;

  const { width, height } = menu.getBoundingClientRect();
  const left = Math.max(
    viewportPadding,
    Math.min(clientX, window.innerWidth - width - viewportPadding)
  );
  const top = Math.max(
    viewportPadding,
    Math.min(clientY, window.innerHeight - height - viewportPadding)
  );

  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
}

function showFieldContextMenu({ header, rowId, value }, clientX, clientY) {
  if (!header) {
    return;
  }

  fieldContextState.header = header;
  fieldContextState.rowId = rowId;
  fieldContextState.value = value;
  fieldContextState.clientX = clientX;
  fieldContextState.clientY = clientY;

  const hasMultipleSelectedCells = state.selectedCells.size > 1;
  fieldMenuCopyValue.textContent = "Copy Value";
  fieldMenuCopyCell.textContent = "Copy Cell";
  fieldMenuViewRow.textContent = "View Row Details";
  fieldMenuCopySelectedHtml.textContent = hasMultipleSelectedCells ? "Copy Selected" : "Copy Selected Rows as HTML";
  fieldMenuCopySelectedHtml.classList.toggle("hidden", !hasMultipleSelectedCells && state.selectedRowIds.size === 0);
  fieldMenuCopyCellsHtml.classList.toggle("hidden", !hasMultipleSelectedCells);
  fieldMenuViewRow.classList.toggle("hidden", hasMultipleSelectedCells);
  fieldMenuCopyValue.classList.toggle("hidden", hasMultipleSelectedCells);
  fieldMenuCopyCell.classList.toggle("hidden", hasMultipleSelectedCells);
  fieldMenuFilterEquals.classList.toggle("hidden", hasMultipleSelectedCells);
  fieldMenuFilterNotEquals.classList.toggle("hidden", hasMultipleSelectedCells);
  fieldMenuVirusTotal.classList.toggle("hidden", hasMultipleSelectedCells);
  fieldMenuFilterEquals.textContent = `Filter: ${header} = this value`;
  fieldMenuFilterNotEquals.textContent = `Filter: ${header} != this value`;
  fieldMenuVirusTotal.textContent = `VirusTotal Lookup for ${header}`;

  fieldContextMenu.classList.remove("hidden");
  positionContextMenu(fieldContextMenu, clientX, clientY);
  hideColumnContextMenu();
}

function hideFieldContextMenu() {
  fieldContextMenu.classList.add("hidden");
  fieldContextState.header = null;
  fieldContextState.rowId = null;
  fieldContextState.value = "";
}

function copyFieldContextValue() {
  const value = fieldContextState.value;
  hideFieldContextMenu();
  copyTextToClipboard(value);
}

function openRowDetailsFromFieldContext() {
  const rowId = fieldContextState.rowId;
  hideFieldContextMenu();
  if (!rowId) {
    return;
  }
  openRowDetailsOverlay(rowId);
}

function copyFieldContextCell() {
  const { header, value } = fieldContextState;
  hideFieldContextMenu();
  copyTextToClipboard(`${header}: ${value}`);
}

function applyFieldFilter(operator) {
  const header = fieldContextState.header;
  const value = fieldContextState.value;
  hideFieldContextMenu();

  if (!header) {
    return;
  }

  state.filters[header] = { operator, value };
  applyFilters();
  renderTable();
  setStatus(`Applied filter on ${header}.`, "ok");
}

function lookupFieldInVirusTotal() {
  const value = fieldContextState.value.trim();
  const header = fieldContextState.header || "Field";
  hideFieldContextMenu();

  if (!value) {
    setStatus("Nothing to look up on VirusTotal.", "warn");
    return;
  }

  const vtUrl = `https://www.virustotal.com/gui/search/${encodeURIComponent(value)}`;
  window.open(vtUrl, "_blank", "noopener,noreferrer");
  setStatus(`Opened VirusTotal lookup for ${header}.`, "ok");
}

async function toggleFirstRowIsHeader() {
  state.firstRowIsHeader = !state.firstRowIsHeader;
  syncMenuCheckboxStates();

  if (!state.fileText && !state.fileBuffer) {
    setStatus(`First Row Is Header: ${state.firstRowIsHeader ? "On" : "Off"}.`, "ok");
    return;
  }

  try {
    await parseCurrentFile();
    clearSelection();
    await renderTable();
    setStatus(`First Row Is Header: ${state.firstRowIsHeader ? "On" : "Off"}.`, "ok");
  } catch (error) {
    console.error(error);
    setStatus("Could not re-parse file with this header setting.", "warn");
  }
}

function toggleWordWrap() {
  state.wordWrap = !state.wordWrap;
  syncMenuCheckboxStates();
  if (state.virtualizedRendering) {
    renderTable();
  } else {
    applyWordWrapClass();
  }
  setStatus(`Word Wrap Fields: ${state.wordWrap ? "On" : "Off"}.`, "ok");
}

function toggleFocusCell() {
  state.focusCell = !state.focusCell;
  try {
    localStorage.setItem(FOCUS_CELL_STORAGE_KEY, state.focusCell ? "1" : "0");
  } catch (error) {
    console.warn("Focus cell preference could not be saved to localStorage.", error);
  }
  syncMenuCheckboxStates();
  syncFocusCellInDom();
  setStatus(`Focus Cell: ${state.focusCell ? "On" : "Off"}.`, "ok");
}

function loadFocusCellPreference() {
  try {
    state.focusCell = localStorage.getItem(FOCUS_CELL_STORAGE_KEY) === "1";
  } catch (error) {
    console.warn("Focus cell preference could not be read from localStorage.", error);
  }
}

function toggleRowNumberVisibility() {
  state.showRowNumbers = !state.showRowNumbers;
  persistRowNumberVisibilityPreference(state.showRowNumbers);
  syncMenuCheckboxStates();
  renderTable();
  setStatus(`Line numbers: ${state.showRowNumbers ? "On" : "Off"}.`, "ok");
}

function toggleHideEmptyCols() {
  state.hideEmptyCols = !state.hideEmptyCols;
  syncMenuCheckboxStates();
  renderTable();
  setStatus(`Hide Empty Columns: ${state.hideEmptyCols ? "On" : "Off"}.`, "ok");
}

function toggleVirtualizedRendering() {
  state.virtualizedRendering = !state.virtualizedRendering;

  syncMenuCheckboxStates();
  renderTable();
  setStatus(`Virtualized Rendering: ${state.virtualizedRendering ? "On" : "Off"}.`, "ok");
}

function getVisibleHeaders() {
  const unpinned = state.headers.filter((header) => {
    if (state.hiddenColumns.has(header)) {
      return false;
    }
    if (!state.hideEmptyCols) {
      return true;
    }
    return state.rows.some((row) => (row[header] || "").trim() !== "");
  });

  const pinned = state.pinnedColumns.filter((header) => !state.hiddenColumns.has(header));
  return [...pinned, ...unpinned.filter((h) => !pinned.includes(h))];
}

function loadRowNumberVisibilityPreference() {
  try {
    const stored = localStorage.getItem(ROW_NUMBER_VISIBILITY_STORAGE_KEY);
    if (stored === "0") {
      state.showRowNumbers = false;
    } else if (stored === "1") {
      state.showRowNumbers = true;
    }
  } catch (error) {
    console.warn("Line-number preference could not be read from localStorage.", error);
  }
}

function persistRowNumberVisibilityPreference(isVisible) {
  try {
    localStorage.setItem(ROW_NUMBER_VISIBILITY_STORAGE_KEY, isVisible ? "1" : "0");
  } catch (error) {
    console.warn("Line-number preference could not be saved to localStorage.", error);
  }
}

function parseCsv(text) {
  parseDelimitedText(text, ",");
}

function parseTsv(text) {
  parseDelimitedText(text, "\t");
}

function parseDelimitedText(text, delimiter) {
  const matrix = parseDelimitedMatrix(text, delimiter);
  const width = matrix.reduce((max, row) => Math.max(max, Array.isArray(row) ? row.length : 0), 0);
  const headerRow = state.firstRowIsHeader ? matrix.shift() || [] : [];
  const headers = Array.from(
    { length: width },
    (_, index) => String(headerRow[index] || `Column ${index + 1}`).trim() || `Column ${index + 1}`
  );
  const rows = matrix.map((row) => normalizeArrayRow(Array.isArray(row) ? row : [], headers));
  hydrateState(headers, rows);
}

function parseCsvMatrix(text) {
  return parseDelimitedMatrix(text, ",");
}

function parseTsvMatrix(text) {
  return parseDelimitedMatrix(text, "\t");
}

function parseDelimitedMatrix(text, delimiter) {
  if (typeof Papa !== "undefined") {
    const parsed = Papa.parse(text, {
      header: false,
      skipEmptyLines: "greedy",
      dynamicTyping: false,
      delimiter
    });
    return parsed.data || [];
  }

  const rows = [];
  let row = [];
  let value = "";
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    const nextCharacter = text[index + 1];

    if (character === '"') {
      if (inQuotes && nextCharacter === '"') {
        value += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (!inQuotes && character === delimiter) {
      row.push(value);
      value = "";
    } else if (!inQuotes && (character === "\n" || character === "\r")) {
      if (character === "\r" && nextCharacter === "\n") {
        index += 1;
      }
      row.push(value);
      if (row.some((cell) => cell.trim())) {
        rows.push(row);
      }
      row = [];
      value = "";
    } else {
      value += character;
    }
  }

  row.push(value);
  if (row.some((cell) => cell.trim())) {
    rows.push(row);
  }
  return rows;
}

function parseJson(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    parseJsonLines(text);
    return;
  }
  const rows = Array.isArray(data) ? data : Array.isArray(data.rows) ? data.rows : null;

  if (!rows) {
    throw new Error("JSON must be an array, or { rows: [...] }.");
  }

  if (!rows.length) {
    hydrateState([], []);
    return;
  }

  if (Array.isArray(rows[0])) {
    parseJsonArrayRows(rows);
    return;
  }

  const headers = deriveHeadersFromObjectRows(rows);
  const normalizedRows = rows.map((row) => normalizeObjectRow(row, headers));
  hydrateState(headers, normalizedRows);
}

function parseJsonLines(text) {
  const rows = [];
  String(text).split(/\r?\n/).forEach((line, index) => {
    if (!line.trim()) {
      return;
    }

    let row;
    try {
      row = JSON.parse(line);
    } catch {
      throw new Error(`Invalid JSON on line ${index + 1}.`);
    }

    if (!row || typeof row !== "object" || Array.isArray(row)) {
      throw new Error(`Expected a JSON object on line ${index + 1}.`);
    }
    rows.push(row);
  });

  const headers = deriveHeadersFromObjectRows(rows);
  const normalizedRows = rows.map((row) => normalizeObjectRow(row, headers));
  hydrateState(headers, normalizedRows);
}

function parseJsonArrayRows(matrix) {
  if (state.firstRowIsHeader && matrix.length > 0) {
    const headerRow = Array.isArray(matrix[0]) ? matrix[0] : [];
    const headers = headerRow.map((value, idx) => String(value || `Column ${idx + 1}`));
    const bodyRows = matrix.slice(1).map((row) => normalizeArrayRow(Array.isArray(row) ? row : [], headers));
    hydrateState(headers, bodyRows);
    return;
  }

  const width = matrix.reduce((max, row) => Math.max(max, Array.isArray(row) ? row.length : 0), 0);
  const headers = Array.from({ length: width }, (_, i) => `Column ${i + 1}`);
  const rows = matrix.map((row) => normalizeArrayRow(Array.isArray(row) ? row : [], headers));
  hydrateState(headers, rows);
}

function assertParseErrors(errors) {
  if (!errors || !errors.length) {
    return;
  }

  const recoverableErrors = new Set(["UndetectableDelimiter", "TooFewFields", "TooManyFields"]);
  const fatalError = errors.find((err) => !recoverableErrors.has(err.code));
  if (fatalError) {
    throw new Error(fatalError.message);
  }
}

function deriveHeadersFromObjectRows(rows) {
  const seen = new Set();
  rows.forEach((row) => {
    if (row && typeof row === "object" && !Array.isArray(row)) {
      Object.keys(row).forEach((key) => seen.add(key));
    }
  });
  return Array.from(seen);
}

function normalizeObjectRow(row, headers) {
  const source = row && typeof row === "object" && !Array.isArray(row) ? row : {};
  const normalized = {};
  headers.forEach((header) => {
    normalized[header] = stringifyCellValue(source[header]);
  });
  return normalized;
}

function normalizeArrayRow(values, headers) {
  const normalized = {};
  headers.forEach((header, index) => {
    normalized[header] = stringifyCellValue(values[index]);
  });
  return normalized;
}

function stringifyCellValue(value) {
  if (value === null || value === undefined) {
    return "";
  }
  if (value instanceof Uint8Array) {
    return `[BLOB ${value.length} bytes]`;
  }
  if (value instanceof ArrayBuffer) {
    return `[BLOB ${value.byteLength} bytes]`;
  }
  if (typeof value === "object") {
    return JSON.stringify(value);
  }
  return String(value);
}

function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function isValidDateParts(year, month, day, hour = 0, minute = 0, second = 0) {
  if (!Number.isInteger(year) || year < 1900 || year > 2500) {
    return false;
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return false;
  }
  if (!Number.isInteger(day) || day < 1 || day > daysInMonth(year, month)) {
    return false;
  }
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
    return false;
  }
  if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
    return false;
  }
  if (!Number.isInteger(second) || second < 0 || second > 59) {
    return false;
  }
  return true;
}

function parseTimestampValue(value) {
  const text = String(value || "").trim();
  if (!text) {
    return null;
  }

  // Unix epoch seconds/milliseconds.
  if (/^-?\d{10}(?:\d{3})?$/.test(text)) {
    const epoch = Number(text.length === 10 ? `${text}000` : text);
    return Number.isFinite(epoch) ? epoch : null;
  }

  // ISO-like forms: yyyy-mm-dd [T ]HH:mm[:ss[.sss]][Z|+00:00].
  const isoMatch = text.match(
    /^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,6})?)?(Z|[+\-]\d{2}:?\d{2})?)?$/
  );
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    const hour = Number(isoMatch[4] || 0);
    const minute = Number(isoMatch[5] || 0);
    const second = Number(isoMatch[6] || 0);
    const tz = isoMatch[7] || "";

    if (!isValidDateParts(year, month, day, hour, minute, second)) {
      return null;
    }

    if (tz) {
      const parsed = Date.parse(text.replace(" ", "T"));
      return Number.isFinite(parsed) ? parsed : null;
    }

    return new Date(year, month - 1, day, hour, minute, second, 0).getTime();
  }

  // dd/mm/yyyy or dd-mm-yyyy with optional HH:mm[:ss] (local time).
  const dmyMatch = text.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2}|\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
  if (dmyMatch) {
    const day = Number(dmyMatch[1]);
    const month = Number(dmyMatch[2]);
    let year = Number(dmyMatch[3]);
    const hour = Number(dmyMatch[4] || 0);
    const minute = Number(dmyMatch[5] || 0);
    const second = Number(dmyMatch[6] || 0);

    if (year < 100) {
      year += 2000;
    }

    if (!isValidDateParts(year, month, day, hour, minute, second)) {
      return null;
    }

    return new Date(year, month - 1, day, hour, minute, second, 0).getTime();
  }

  return null;
}

function valueLooksLikeDateTime(value) {
  return parseTimestampValue(value) !== null;
}

function detectDateTimeHeaders() {
  const sampleRows = state.rows.slice(0, DATETIME_DETECT_SAMPLE_ROWS);
  const detected = [];

  state.headers.forEach((header) => {
    let nonEmpty = 0;
    let hits = 0;
    let hasExplicitTimestamp = false;

    for (const row of sampleRows) {
      const value = String(row[header] || "").trim();
      if (!value) {
        continue;
      }

      nonEmpty += 1;
      if (parseTimestampValue(value) !== null) {
        hits += 1;
      }

      if (/^(?:\d{4}-\d{2}-\d{2}(?:[T\s]\d{2}:\d{2}(?::\d{2}(?:\.\d{1,6})?)?(?:Z|[\+\-]\d{2}:?\d{2})?)?|\d{10}(?:\d{3})?)$/.test(value)
        && parseTimestampValue(value) !== null) {
        hasExplicitTimestamp = true;
      }
    }

    if (hasExplicitTimestamp) {
      detected.push(header);
      return;
    }

    if (nonEmpty >= DATETIME_DETECT_MIN_NON_EMPTY
      && nonEmpty > 0
      && hits / nonEmpty >= DATETIME_DETECT_THRESHOLD) {
      detected.push(header);
    }
  });

  state.datetimeHeaders = detected;
}

function syncTimeWindowColumnWithDetectedHeaders() {
  if (!state.datetimeHeaders.length) {
    state.timeWindow.column = "";
    state.timeWindow.start = "";
    state.timeWindow.end = "";
    return;
  }

  if (!state.datetimeHeaders.includes(state.timeWindow.column)) {
    state.timeWindow.column = state.datetimeHeaders[0];
  }
}

function updateTimeWindowControls() {
  syncColumnChartToolbarButton();
  const hasDateTimeColumns = state.datetimeHeaders.length > 0;
  timeWindowWrap.classList.toggle("hidden", !(hasDateTimeColumns && state.timeWindow.enabled));

  timeWindowEnabledMenuItem.setAttribute("aria-checked", state.timeWindow.enabled ? "true" : "false");

  if (!hasDateTimeColumns) {
    timeWindowColumnLabel.textContent = "(no column)";
    timeWindowStartInput.value = "";
    timeWindowEndInput.value = "";
    updateTimeWindowFieldMenu();
    return;
  }

  timeWindowColumnLabel.textContent = state.timeWindow.column || "(no column)";
  timeWindowStartInput.value = state.timeWindow.start;
  timeWindowEndInput.value = state.timeWindow.end;
  updateTimeWindowFieldMenu();
}

function onTimeWindowEnabledMenuItemClick() {
  state.timeWindow.enabled = !state.timeWindow.enabled;
  updateTimeWindowControls();
  applyFilters();
  renderTable();
  setStatus(`Time window ${state.timeWindow.enabled ? "enabled" : "disabled"}.`, "ok");
}

function onTimeWindowFieldMenuClick(event) {
  const item = event.target.closest("button[data-time-window-column]");
  if (!item) {
    return;
  }

  const nextColumn = item.dataset.timeWindowColumn || "";
  if (!nextColumn || nextColumn === state.timeWindow.column) {
    return;
  }

  state.timeWindow.column = nextColumn;
  updateTimeWindowControls();
  applyFilters();
  renderTable();
  setStatus(`Time window column set to ${nextColumn}.`, "ok");
}

function updateTimeWindowFieldMenu() {
  timeWindowFieldMenu.innerHTML = "";

  if (!state.datetimeHeaders.length) {
    const disabledItem = document.createElement("button");
    disabledItem.className = "menu-action";
    disabledItem.type = "button";
    disabledItem.disabled = true;
    disabledItem.textContent = "No datetime columns detected";
    timeWindowFieldMenu.appendChild(disabledItem);
    return;
  }

  state.datetimeHeaders.forEach((header) => {
    const item = document.createElement("button");
    item.className = "menu-action";
    item.type = "button";
    item.setAttribute("role", "menuitemcheckbox");
    item.setAttribute("aria-checked", state.timeWindow.column === header ? "true" : "false");
    item.dataset.timeWindowColumn = header;
    item.textContent = header;
    timeWindowFieldMenu.appendChild(item);
  });
}

function onTimeWindowInputChange() {
  state.timeWindow.start = timeWindowStartInput.value || "";
  state.timeWindow.end = timeWindowEndInput.value || "";
  applyFilters();
  renderTable();
}

function clearTimeWindowFilter() {
  if (!state.datetimeHeaders.length) {
    return;
  }

  state.timeWindow.start = "";
  state.timeWindow.end = "";
  timeWindowStartInput.value = "";
  timeWindowEndInput.value = "";
  applyFilters();
  renderTable();
  setStatus("Time window cleared.", "ok");
}

function getActiveTimeWindowFilter() {
  if (!state.timeWindow.enabled || !state.timeWindow.column || (!state.timeWindow.start && !state.timeWindow.end)) {
    return null;
  }

  const startMs = state.timeWindow.start ? parseTimestampValue(state.timeWindow.start) : null;
  const endMs = state.timeWindow.end ? parseTimestampValue(state.timeWindow.end) : null;

  if ((state.timeWindow.start && !Number.isFinite(startMs)) || (state.timeWindow.end && !Number.isFinite(endMs))) {
    return null;
  }

  return {
    column: state.timeWindow.column,
    startMs: Number.isFinite(startMs) ? startMs : null,
    endMs: Number.isFinite(endMs) ? endMs : null
  };
}

function rowMatchesTimeWindow(row, timeWindow) {
  const rawValue = row[timeWindow.column];
  const rowMs = parseTimestampValue(rawValue);
  if (rowMs === null) {
    return false;
  }

  if (timeWindow.startMs !== null && rowMs < timeWindow.startMs) {
    return false;
  }

  if (timeWindow.endMs !== null && rowMs > timeWindow.endMs) {
    return false;
  }

  return true;
}

function hydrateState(headers, rows) {
  state.headers = headers;
  state.rows = rows.map((row, index) => ({ ...row, __rowId: String(index), __sourceIndex: index }));
  state.filters = {};
  state.globalSearch = "";
  state.advancedSearch = "";
  state.advancedSearchAst = null;
  state.advancedSearchError = "";
  state.rowColorByColumn = "";
  state.filteredRows = state.rows;
  state.visibleRowIds = [];
  state.sort = { header: null, direction: null };
  state.selectedRowIds = new Set();
  state.selectedCells = new Set();
  state.cellSelectionAnchor = null;
  state.activeCell = null;
  if (!Number.isFinite(state.rowNumberWidth)) {
    state.rowNumberWidth = 72;
  }
  detectDateTimeHeaders();
  syncTimeWindowColumnWithDetectedHeaders();
  syncColumnChartToolbarButton();
  syncColumnChartToolbarButton();
  globalSearchInput.value = "";
  advancedSearchInput.value = "";
  advancedSearchInput.removeAttribute("aria-invalid");
  advancedSearchInput.title = "";
  ensureColumnWidths();
  updateSelectedActionsVisibility();
  updateTimeWindowControls();
}

const COL_PX_PER_CHAR = 8;
const COL_MIN_PX = 60;
const COL_MAX_PX = 380; // ~50 chars
const COL_SAMPLE_ROWS = 500;
const SELECTION_COLUMN_WIDTH = 34;
const COL_HEADER_BASE_PX = 46; // drag + sort controls + resize affordance
const COL_FILTER_UI_MIN_PX = 168; // keeps operator + filter input readable with Cascadia Mono
const DATETIME_DETECT_SAMPLE_ROWS = 1200;
const DATETIME_DETECT_MIN_NON_EMPTY = 30;
const DATETIME_DETECT_THRESHOLD = 0.82;
const HEADER_DRAG_DROP_RADIUS = 14;

function ensureColumnWidths() {
  const next = {};
  const sample = state.rows.slice(0, COL_SAMPLE_ROWS);

  state.headers.forEach((header) => {
    if (state.columnWidths[header]) {
      next[header] = state.columnWidths[header];
      return;
    }

    let maxDataChars = 0;
    for (const row of sample) {
      const len = (row[header] || "").length;
      if (len > maxDataChars) {
        maxDataChars = len;
      }
    }

    const dataWidth = Math.ceil(maxDataChars * COL_PX_PER_CHAR) + 12; // +12 for cell padding
    const headerWidth = Math.ceil(header.length * COL_PX_PER_CHAR) + COL_HEADER_BASE_PX;
    const uiWidth = Math.max(COL_MIN_PX, COL_FILTER_UI_MIN_PX);
    const raw = Math.max(dataWidth, headerWidth, uiWidth);
    next[header] = Math.min(COL_MAX_PX, Math.max(COL_MIN_PX, raw));
  });

  state.columnWidths = next;
}

function getLeadingColumnCount() {
  return state.showRowNumbers ? 2 : 1;
}

function getLeadingTableWidth() {
  return SELECTION_COLUMN_WIDTH + (state.showRowNumbers ? state.rowNumberWidth : 0);
}

function syncDataTableWidth(visibleHeaders = getVisibleHeaders()) {
  if (!dataTable) {
    return;
  }

  if (!state.headers.length) {
    dataTable.style.width = "";
    return;
  }

  const totalWidth = visibleHeaders.reduce((sum, header) => sum + (state.columnWidths[header] || COL_MIN_PX), 0);
  const fullWidth = getLeadingTableWidth() + totalWidth;
  dataTable.style.width = `${Math.max(1, Math.round(fullWidth))}px`;
}

function clearSelection() {
  state.selectedRowIds = new Set();
  updateSelectedActionsVisibility();
}

function resetState() {
  cancelPendingRender();
  closeDocumentPanes();

  state.headers = [];
  state.rows = [];
  state.filteredRows = [];
  state.visibleRowIds = [];
  state.filters = {};
  state.globalSearch = "";
  state.advancedSearch = "";
  state.advancedSearchAst = null;
  state.advancedSearchError = "";
  state.rowColorByColumn = "";
  state.sort = { header: null, direction: null };
  state.selectedRowIds = new Set();
  state.selectedCells = new Set();
  state.cellSelectionAnchor = null;
  state.activeCell = null;
  state.columnWidths = {};
  state.rowNumberWidth = 72;
  state.groupByColumns = [];
  state.expandedGroups.clear();
  state.pinnedColumns = [];
  state.hiddenColumns.clear();
  state.findQuery = "";
  state.findMatches = [];
  state.findMatchLookup = new Set();
  state.activeFindMatchIndex = -1;
  state.fileText = "";
  state.fileBuffer = null;
  state.fileName = "";
  state.fileType = "";
  state.sqliteTables = [];
  state.sqliteTableName = "";
  state.xlsxSheets = [];
  state.xlsxSheetName = "";
  state.datetimeHeaders = [];
  dataProfileState.timestampHeader = "";
  dataProfileActivity.classList.add("hidden");
  columnChartToggleBtn.setAttribute("aria-expanded", "false");
  state.timeWindow = { enabled: false, column: "", start: "", end: "" };
  globalSearchInput.value = "";
  advancedSearchInput.value = "";
  advancedSearchInput.removeAttribute("aria-invalid");
  advancedSearchInput.title = "";
  findInput.value = "";
  findWrap.classList.add("hidden");
  updateFindCount();
  resetTableScrollPosition();
  renderGroupByChips();
  groupByZone.dataset.dropActive = "false";
  updateSqliteTablePicker();
  updateTimeWindowControls();
  updateSelectedActionsVisibility();
  clearRowDetailsTabs();
  updateDocumentTitle();
}

function resetTableScrollPosition() {
  detachVirtualScrollHandler();
  scrollTableToStart();
}

function scrollTableToStart() {
  tableScroll.scrollLeft = 0;
  tableScroll.scrollTop = 0;
}

function finishTableRender(options) {
  if (!options.resetScrollPosition) {
    focusActiveFindMatch();
    return;
  }

  const { left = 0, top = 0 } = options.scrollPosition || {};
  tableScroll.scrollLeft = left;
  tableScroll.scrollTop = top;
  if (state.virtualizedRendering) {
    if (state.groupByColumns.length) {
      renderVirtualizedGroupedRows();
    } else {
      renderVirtualizedRows();
    }
    tableScroll.scrollLeft = left;
    tableScroll.scrollTop = top;
  }
  renderState.pendingScrollRestore = null;
}

function closeFile() {
  if (tabsState.activeTabId === null) {
    setStatus("No file tab is open.", "warn");
    return;
  }

  closeTab(tabsState.activeTabId);
}

function closeAllTabs() {
  fileLoadVersion += 1;
  const activeTab = getActiveTabRecord();
  if (!activeTab) {
    setStatus("No file tab is open.", "warn");
    return;
  }

  tabsState.tabs = [activeTab];
  closeTab(activeTab.id, { suppressStatus: true });
  hideLoadingProgress();
  setStatus("All file tabs closed.", "ok");
}

function closeOtherTabs() {
  const activeTab = getActiveTabRecord();
  if (!activeTab) {
    setStatus("No file tab is open.", "warn");
    return;
  }
  if (tabsState.tabs.length === 1) {
    setStatus("No other file tabs are open.", "warn");
    return;
  }

  tabsState.tabs = [activeTab];
  renderFileTabs();
  setStatus("Other file tabs closed.", "ok");
}

function showFindBar() {
  findWrap.classList.remove("hidden");
  findInput.focus();
  findInput.select();
}

function onFindInput() {
  state.findQuery = findInput.value || "";
  state.findMatches = [];
  state.findMatchLookup = new Set();
  state.activeFindMatchIndex = -1;
  clearFindHighlightsInDom();
  updateFindCount();
}

function onFindInputKeyDown(event) {
  if (event.key !== "Enter") {
    return;
  }

  event.preventDefault();

  rebuildFindMatches();
  syncFindMatchHighlightsInDom();

  if (!state.findMatches.length) {
    state.activeFindMatchIndex = -1;
    updateFindCount();
    setStatus("No find matches.", "warn");
    return;
  }

  const previousMatch = getActiveFindMatch();
  state.activeFindMatchIndex = 0;
  updateFindCount();
  const firstMatch = getActiveFindMatch();
  updateActiveFindHighlightInDom(previousMatch, firstMatch);
  focusActiveFindMatch();
}

function normalizeFindNeedle() {
  return state.findQuery.trim().toLowerCase();
}

function rebuildFindMatches() {
  const needle = normalizeFindNeedle();
  if (!needle || !state.headers.length) {
    state.findMatches = [];
    state.findMatchLookup = new Set();
    state.activeFindMatchIndex = -1;
    updateFindCount();
    return;
  }

  const visibleHeaders = getVisibleHeaders();
  const searchRows = getFindSearchRows();
  const matches = [];

  searchRows.forEach((row, rowIndex) => {
    visibleHeaders.forEach((header) => {
      const value = (row[header] || "").toLowerCase();
      if (value.includes(needle)) {
        matches.push({ rowId: row.__rowId, header, rowIndex });
      }
    });
  });

  state.findMatches = matches;
  state.findMatchLookup = new Set(matches.map((match) => `${match.rowId}\u241f${match.header}`));
  if (!matches.length) {
    state.activeFindMatchIndex = -1;
  } else if (state.activeFindMatchIndex < 0 || state.activeFindMatchIndex >= matches.length) {
    state.activeFindMatchIndex = 0;
  }
  updateFindCount();
}

function updateFindCount() {
  const active = state.activeFindMatchIndex >= 0 ? state.activeFindMatchIndex + 1 : 0;
  findCount.textContent = `${active} / ${state.findMatches.length}`;
}

function getActiveFindMatch() {
  if (state.activeFindMatchIndex < 0 || state.activeFindMatchIndex >= state.findMatches.length) {
    return null;
  }
  return state.findMatches[state.activeFindMatchIndex];
}

function isCellFindMatch(rowId, header) {
  if (!normalizeFindNeedle()) {
    return false;
  }
  return state.findMatchLookup.has(`${rowId}\u241f${header}`);
}

function isCellActiveFindMatch(rowId, header) {
  const match = getActiveFindMatch();
  return Boolean(match && match.rowId === rowId && match.header === header);
}

function findNextMatch() {
  rebuildFindMatches();
  syncFindMatchHighlightsInDom();
  if (!state.findMatches.length) {
    setStatus("No find matches.", "warn");
    return;
  }

  const previousMatch = getActiveFindMatch();
  state.activeFindMatchIndex = (state.activeFindMatchIndex + 1 + state.findMatches.length) % state.findMatches.length;
  updateFindCount();
  const nextMatch = getActiveFindMatch();
  updateActiveFindHighlightInDom(previousMatch, nextMatch);
  focusActiveFindMatch();
}

function findPreviousMatch() {
  rebuildFindMatches();
  syncFindMatchHighlightsInDom();
  if (!state.findMatches.length) {
    setStatus("No find matches.", "warn");
    return;
  }

  const previousMatch = getActiveFindMatch();
  state.activeFindMatchIndex = (state.activeFindMatchIndex - 1 + state.findMatches.length) % state.findMatches.length;
  updateFindCount();
  const nextMatch = getActiveFindMatch();
  updateActiveFindHighlightInDom(previousMatch, nextMatch);
  focusActiveFindMatch();
}

function expandGroupsForFindMatch(rowId) {
  if (!state.groupByColumns.length) {
    return false;
  }

  const row = getRowById(rowId);
  if (!row) {
    return false;
  }

  let groupPath = "";
  let changed = false;
  state.groupByColumns.forEach((header) => {
    const value = row[header] || "(blank)";
    groupPath = groupPath ? `${groupPath}\u241f${value}` : value;
    if (!state.expandedGroups.has(groupPath)) {
      state.expandedGroups.add(groupPath);
      changed = true;
    }
  });

  return changed;
}

function focusActiveFindMatch() {
  const match = getActiveFindMatch();
  if (!match) {
    return;
  }

  if (expandGroupsForFindMatch(match.rowId)) {
    renderTable();
    return;
  }

  const visibleIndex = state.filteredRows.findIndex((row) => row.__rowId === match.rowId);
  if (visibleIndex < 0) {
    setStatus("Match is outside the current visible rows.", "warn");
    return;
  }

  if (state.virtualizedRendering && !state.groupByColumns.length) {
    tableScroll.scrollTop = Math.max(0, visibleIndex * virtualState.rowHeight - virtualState.rowHeight * 2);
    renderVirtualizedRows();
  }

  const tabId = tabsState.activeTabId;
  const renderPassId = renderState.renderPassId;
  requestAnimationFrame(() => {
    if (tabId !== tabsState.activeTabId || renderPassId !== renderState.renderPassId) {
      return;
    }
    const target = dataTable.querySelector(
      `td[data-row-id="${match.rowId}"][data-header="${CSS.escape(match.header)}"]`
    );
    if (target) {
      target.scrollIntoView({ behavior: "auto", block: "center", inline: "nearest" });
    }
  });
}

function updateActiveFindHighlightInDom(previousMatch, nextMatch) {
  if (previousMatch) {
    const previousCell = dataTable.querySelector(
      `td[data-row-id="${previousMatch.rowId}"][data-header="${CSS.escape(previousMatch.header)}"]`
    );
    if (previousCell) {
      previousCell.classList.remove("find-active-match");
    }
  }

  if (nextMatch) {
    const nextCell = dataTable.querySelector(
      `td[data-row-id="${nextMatch.rowId}"][data-header="${CSS.escape(nextMatch.header)}"]`
    );
    if (nextCell) {
      nextCell.classList.add("find-active-match");
    }
  }
}

function clearFindHighlightsInDom() {
  const cells = dataTable.querySelectorAll("tbody td.find-match, tbody td.find-active-match");
  cells.forEach((cell) => {
    cell.classList.remove("find-match", "find-active-match");
  });
}

function syncFindMatchHighlightsInDom() {
  const cells = dataTable.querySelectorAll("tbody td[data-row-id][data-header]");
  cells.forEach((cell) => {
    const rowId = cell.dataset.rowId;
    const header = cell.dataset.header;
    const key = `${rowId}\u241f${header}`;
    const isMatch = state.findMatchLookup.has(key);
    cell.classList.toggle("find-match", isMatch);
    cell.classList.remove("find-active-match");
  });
}

function getActiveColumnFilters() {
  return Object.entries(state.filters)
    .map(([header, def]) => [header, normalizeFilterDefinition(def)])
    .filter(([, rule]) => {
      if (!rule) {
        return false;
      }
      return !filterOperatorNeedsValue(rule.operator) || rule.value.trim() !== "";
    });
}

function compareRowsByCurrentSort(a, b) {
  const { header, direction } = state.sort;
  if (!header || !direction) {
    return 0;
  }

  const av = a[header] || "";
  const bv = b[header] || "";
  const numA = Number(av);
  const numB = Number(bv);
  const numeric = av !== "" && bv !== "" && !Number.isNaN(numA) && !Number.isNaN(numB);
  const cmp = numeric
    ? numA - numB
    : av.localeCompare(bv, undefined, { numeric: true, sensitivity: "base" });
  return direction === "desc" ? -cmp : cmp;
}

function rowMatchesColumnFilters(row, filters) {
  if (!filters.length) {
    return true;
  }

  return filters.every(([header, rule]) => evaluateFilterRule(row[header], rule));
}

function getFindSearchRows() {
  // Global search is intentionally ignored for Find navigation.
  const filters = getActiveColumnFilters();
  const rows = state.rows.filter((row) => rowMatchesColumnFilters(row, filters));

  if (!state.sort.header || !state.sort.direction) {
    return rows;
  }

  return [...rows].sort(compareRowsByCurrentSort);
}

function applyRowNumberWidth(width) {
  const col = dataTable.querySelector("col.row-number-col");
  if (col) {
    col.style.width = `${width}px`;
  }

  const th = dataTable.querySelector("thead th.row-number-col");
  if (th) {
    th.style.width = `${width}px`;
  }
}

function renderGroupByChips() {
  if (!groupByList) {
    return;
  }

  groupByList.innerHTML = "";

  if (!state.groupByColumns.length) {
    groupByLabel.classList.add("hidden");
    groupByHint.classList.remove("hidden");
    return;
  }

  state.groupByColumns.forEach((header, index) => {
    const node = document.createElement("div");
    node.className = "group-chip-node";
    node.style.setProperty("--group-level", String(index));

    if (index > 0) {
      const connector = document.createElement("span");
      connector.className = "group-chip-connector";
      connector.setAttribute("aria-hidden", "true");
      node.appendChild(connector);
    }

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "group-chip";
    chip.draggable = true;
    chip.dataset.groupIndex = String(index);
    chip.dataset.tooltip = "Drag to reorder grouped fields";
    chip.setAttribute("aria-label", `${header}. Drag to reorder grouped fields`);
    chip.textContent = header;

    chip.addEventListener("dragstart", onGroupChipDragStart);
    chip.addEventListener("dragover", onGroupChipDragOver);
    chip.addEventListener("drop", onGroupChipDrop);
    chip.addEventListener("dragend", onGroupChipDragEnd);

    const removeBtn = document.createElement("span");
    removeBtn.className = "group-chip-remove";
    removeBtn.textContent = "\u00D7";
    removeBtn.dataset.tooltip = `Remove ${header} from grouping`;
    removeBtn.setAttribute("aria-label", `Remove ${header} from grouping`);
    removeBtn.dataset.header = header;
    removeBtn.addEventListener("click", onRemoveGroupField);
    chip.appendChild(removeBtn);

    node.appendChild(chip);
    groupByList.appendChild(node);
  });

  groupByHint.classList.add("hidden");
  groupByLabel.classList.remove("hidden");
}

function getUniqueValuesWithCounts(columnName) {
  const counts = {};
  state.filteredRows.forEach((row) => {
    const value = row[columnName] || "(blank)";
    counts[value] = (counts[value] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count); // Sort by count descending
}

function buildNestedGroups(rows, groupColumns, level = 0) {
  if (level >= groupColumns.length) {
    return rows;
  }

  const header = groupColumns[level];
  const buckets = new Map();

  rows.forEach((row) => {
    const key = row[header] || "(blank)";
    if (!buckets.has(key)) {
      buckets.set(key, []);
    }
    buckets.get(key).push(row);
  });

  return Array.from(buckets.entries())
    .map(([value, bucketRows]) => ({
      value,
      count: bucketRows.length,
      children: buildNestedGroups(bucketRows, groupColumns, level + 1)
    }))
    .sort((a, b) => b.count - a.count);
}

function appendTableHeader(thead, visibleHeaders) {
  const headerRow = document.createElement("tr");

  const selectAllTh = document.createElement("th");
  selectAllTh.className = "selection-col";
  const selectAll = document.createElement("input");
  selectAll.type = "checkbox";
  selectAll.className = "select-all-checkbox";
  selectAll.checked = areAllVisibleSelected();
  selectAll.addEventListener("change", onToggleSelectAllVisible);
  selectAllTh.appendChild(selectAll);
  headerRow.appendChild(selectAllTh);

  if (state.showRowNumbers) {
    const rowNumberTh = document.createElement("th");
    rowNumberTh.className = "row-number-col";
    rowNumberTh.style.width = `${state.rowNumberWidth}px`;
    rowNumberTh.title = "Original row number";
    rowNumberTh.textContent = "#";

    const rowNumberResize = document.createElement("div");
    rowNumberResize.className = "resize-handle row-number-resize";
    rowNumberResize.dataset.header = "__rowNumber";
    rowNumberResize.dataset.colIndex = "-2";
    rowNumberResize.addEventListener("mousedown", onColumnResizeStart);
    rowNumberTh.appendChild(rowNumberResize);
    headerRow.appendChild(rowNumberTh);
  }

  visibleHeaders.forEach((header) => {
    const th = document.createElement("th");
    th.style.width = `${state.columnWidths[header]}px`;
    th.dataset.header = header;
    const dragInstruction = "Drag to reorder columns or drop into group area";
    th.title = dragInstruction;
    th.addEventListener("mousedown", onGroupDragStart);
    th.addEventListener("contextmenu", (e) => onColumnHeaderContextMenu(e, header));

    if (state.pinnedColumns.includes(header)) {
      th.classList.add("pinned-col");
      th.style.left = `${calculatePinnedColumnLeftOffset(header)}px`;
    }

    const content = document.createElement("div");
    content.className = "header-content";

    const dragHandle = document.createElement("div");
    dragHandle.className = "col-drag-handle";
    dragHandle.dataset.colIndex = String(state.headers.indexOf(header));
    dragHandle.title = dragInstruction;
    dragHandle.textContent = "\u22EE";
    dragHandle.addEventListener("mousedown", onColDragStart);

    const sortGlyph = document.createElement("button");
    sortGlyph.className = "col-sort-btn";
    sortGlyph.dataset.header = header;
    sortGlyph.tabIndex = -1;
    const sortDir = state.sort.header === header ? state.sort.direction : null;
    sortGlyph.textContent = sortDir === "asc" ? "\u25B2" : sortDir === "desc" ? "\u25BC" : "\u25BC";
    sortGlyph.classList.toggle("col-sort-active", sortDir !== null);
    sortGlyph.title = sortDir === "asc" ? "Sorted ascending — click for descending" : sortDir === "desc" ? "Sorted descending — click to clear" : "Click to sort ascending";
    sortGlyph.addEventListener("click", onSortClick);

    const controls = document.createElement("div");
    controls.className = "col-controls";
    controls.appendChild(dragHandle);
    controls.appendChild(sortGlyph);

    const title = document.createElement("div");
    title.className = "col-title";
    title.textContent = header;
    title.dataset.header = header;
    title.title = dragInstruction;

    const filterDef = normalizeFilterDefinition(state.filters[header]) || {
      operator: "contains",
      value: ""
    };

    const opSelect = createFilterOperatorSelect(header, filterDef.operator);

    const input = document.createElement("input");
    input.className = "filter-input";
    input.type = "text";
    input.placeholder = filterOperatorNeedsValue(filterDef.operator) ? "" : "(no value needed)";
    input.disabled = !filterOperatorNeedsValue(filterDef.operator);
    input.title = "Type filter text, then press Enter";
    input.value = filterDef.value || "";
    input.dataset.header = header;
    input.addEventListener("keydown", onFilterInputKeyDown);

    const resizeHandle = document.createElement("div");
    resizeHandle.className = "resize-handle";
    resizeHandle.dataset.header = header;
    resizeHandle.dataset.colIndex = String(state.headers.indexOf(header));
    resizeHandle.addEventListener("mousedown", onColumnResizeStart);

    content.appendChild(controls);
    content.appendChild(title);
    content.appendChild(opSelect);
    content.appendChild(input);
    content.appendChild(resizeHandle);
    th.appendChild(content);
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
}

function appendDataRow(tbody, row, visibleHeaders) {
  const tr = document.createElement("tr");
  applyRowColoring(tr, row);
  tr.classList.toggle("row-details-open", !rowDetailsOverlay.classList.contains("hidden") && rowDetailsOverlay.dataset.rowId === row.__rowId);
  tr.classList.toggle("focus-cell-row", Boolean(state.focusCell && state.activeCell && state.activeCell.rowId === row.__rowId));

  const selectTd = document.createElement("td");
  selectTd.className = "selection-cell";

  const selectInner = document.createElement("div");
  selectInner.className = "selection-cell-inner";

  const rowMenuBtn = document.createElement("button");
  rowMenuBtn.type = "button";
  rowMenuBtn.className = "row-menu-trigger";
  rowMenuBtn.dataset.rowId = row.__rowId;
  rowMenuBtn.setAttribute("aria-controls", "rowDetailsOverlay");
  setRowDetailsTriggerState(
    rowMenuBtn,
    !rowDetailsOverlay.classList.contains("hidden") && rowDetailsOverlay.dataset.rowId === row.__rowId
  );
  rowMenuBtn.addEventListener("click", onRowMenuTriggerClick);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "row-checkbox";
  checkbox.checked = state.selectedRowIds.has(row.__rowId);
  checkbox.dataset.rowId = row.__rowId;
  checkbox.addEventListener("change", onRowSelectToggle);

  selectInner.appendChild(rowMenuBtn);
  selectInner.appendChild(checkbox);
  selectTd.appendChild(selectInner);
  tr.appendChild(selectTd);

  if (state.showRowNumbers) {
    const rowNumberTd = document.createElement("td");
    rowNumberTd.className = "row-number-cell";

    const rowNumberInner = document.createElement("div");
    rowNumberInner.className = "row-number-inner";

    const rowNumberText = document.createElement("span");
    rowNumberText.className = "row-number-text";
    rowNumberText.textContent = String(row.__sourceIndex + 1);

    rowNumberInner.appendChild(rowNumberText);
    rowNumberTd.appendChild(rowNumberInner);
    tr.appendChild(rowNumberTd);
  }

  visibleHeaders.forEach((header) => {
    const td = document.createElement("td");
    td.dataset.rowId = row.__rowId;
    td.dataset.header = header;
    td.textContent = row[header] || "";
    td.classList.toggle("focus-cell-column", Boolean(state.focusCell && state.activeCell && state.activeCell.header === header));
    applyCellSelectionClasses(td, row.__rowId, header);

    if (isCellFindMatch(row.__rowId, header)) {
      td.classList.add("find-match");
    }
    if (isCellActiveFindMatch(row.__rowId, header)) {
      td.classList.add("find-active-match");
    }

    if (state.pinnedColumns.includes(header)) {
      td.classList.add("pinned-cell");
      td.style.left = `${calculatePinnedColumnLeftOffset(header)}px`;
    }
    tr.appendChild(td);
  });

  tbody.appendChild(tr);
}

function flattenGroupedRenderRows(nodes, level, visibleHeaders, pathPrefix = "", target = []) {
  const header = state.groupByColumns[level];
  const isLeafLevel = level === state.groupByColumns.length - 1;

  nodes.forEach((node) => {
    const groupPath = pathPrefix ? `${pathPrefix}\u241f${node.value}` : node.value;
    const isExpanded = state.expandedGroups.has(groupPath);
    target.push({ kind: "group-header", level, header, node, groupPath, visibleHeaders });

    if (!isExpanded) {
      return;
    }

    if (isLeafLevel) {
      node.children.forEach((row) => {
        target.push({ kind: "data-row", row, visibleHeaders });
      });
      return;
    }

    flattenGroupedRenderRows(node.children, level + 1, visibleHeaders, groupPath, target);
  });

  return target;
}

function collectVisibleRowIdsFromGroupedNodes(nodes, level, pathPrefix = "", ids = []) {
  const isLeafLevel = level === state.groupByColumns.length - 1;

  nodes.forEach((node) => {
    const groupPath = pathPrefix ? `${pathPrefix}\u241f${node.value}` : node.value;
    if (!state.expandedGroups.has(groupPath)) {
      return;
    }

    if (isLeafLevel) {
      node.children.forEach((row) => ids.push(row.__rowId));
      return;
    }

    collectVisibleRowIdsFromGroupedNodes(node.children, level + 1, groupPath, ids);
  });

  return ids;
}

function appendGroupedRenderItem(tbody, item) {
  if (item.kind === "data-row") {
    appendDataRow(tbody, item.row, item.visibleHeaders);
    return;
  }

  const headerRow = document.createElement("tr");
  headerRow.className = "group-header-row";

  const headerCell = document.createElement("td");
  headerCell.colSpan = item.visibleHeaders.length + getLeadingColumnCount();
  headerCell.style.padding = "0";

  const headerContent = document.createElement("div");
  headerContent.className = "group-header";
  headerContent.style.paddingLeft = `${8 + item.level * 16}px`;
  headerContent.addEventListener("click", () => onToggleGroupExpand(item.groupPath));

  const expandBtn = document.createElement("button");
  expandBtn.className = "group-expand-toggle";
  expandBtn.textContent = state.expandedGroups.has(item.groupPath) ? "▼" : "▶";
  expandBtn.type = "button";
  headerContent.appendChild(expandBtn);

  const headerText = document.createElement("div");
  headerText.className = "group-header-text";
  headerText.textContent = `${item.header}: ${item.node.value} (Count: ${item.node.count})`;
  headerContent.appendChild(headerText);

  headerCell.appendChild(headerContent);
  headerRow.appendChild(headerCell);
  tbody.appendChild(headerRow);
}

function cancelPendingRender() {
  renderState.renderPassId += 1;
  renderState.pendingScrollRestore = null;
  if (renderState.rafId) {
    cancelAnimationFrame(renderState.rafId);
    renderState.rafId = null;
    renderState.resolvePendingBatch();
    renderState.resolvePendingBatch = null;
  }
  return renderState.renderPassId;
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve));
}

async function yieldToBrowser() {
  await nextFrame();
  await new Promise((resolve) => window.setTimeout(resolve, 0));
}

async function appendItemsInBatches(tbody, items, appendItem, options = {}) {
  const {
    renderPassId,
    batchSize = RENDER_BATCH_SIZE,
    showProgress = false,
    progressBase = 0,
    progressSpan = 100,
    progressLabel = "Rendering"
  } = options;

  if (!items.length) {
    return;
  }

  let cursor = 0;

  while (cursor < items.length) {
    if (renderPassId !== renderState.renderPassId) {
      return;
    }

    const fragment = document.createDocumentFragment();
    const end = Math.min(cursor + batchSize, items.length);
    for (let i = cursor; i < end; i += 1) {
      appendItem(fragment, items[i]);
    }
    tbody.appendChild(fragment);
    cursor = end;

    if (showProgress) {
      const pct = progressBase + Math.round((cursor / items.length) * progressSpan);
      showLoadingProgress(pct, `${progressLabel}: ${cursor.toLocaleString()} / ${items.length.toLocaleString()}`);
    }

    if (cursor < items.length) {
      await new Promise((resolve) => {
        renderState.resolvePendingBatch = resolve;
        renderState.rafId = requestAnimationFrame(() => {
          renderState.rafId = null;
          renderState.resolvePendingBatch = null;
          resolve();
        });
      });
    }
  }
}

async function renderGroupedView(options = {}, renderPassId = renderState.renderPassId) {
  const keepProgressVisible = Boolean(options.keepProgressVisible);
  dataTable.innerHTML = "";

  if (!state.headers.length || !state.groupByColumns.length) {
    await renderTable(options);
    return;
  }

  const visibleHeaders = getVisibleHeaders();
  syncDataTableWidth(visibleHeaders);

  const colgroup = document.createElement("colgroup");
  const selectionCol = document.createElement("col");
  selectionCol.className = "selection-col";
  selectionCol.style.width = `${SELECTION_COLUMN_WIDTH}px`;
  colgroup.appendChild(selectionCol);

  if (state.showRowNumbers) {
    const rowNumberCol = document.createElement("col");
    rowNumberCol.className = "row-number-col";
    rowNumberCol.style.width = `${state.rowNumberWidth}px`;
    colgroup.appendChild(rowNumberCol);
  }
  visibleHeaders.forEach((header) => {
    const col = document.createElement("col");
    col.dataset.header = header;
    col.dataset.colIndex = String(state.headers.indexOf(header));
    col.style.width = `${state.columnWidths[header]}px`;
    colgroup.appendChild(col);
  });
  dataTable.appendChild(colgroup);

  const thead = document.createElement("thead");
  appendTableHeader(thead, visibleHeaders);
  dataTable.appendChild(thead);

  const tbody = document.createElement("tbody");
  const groupedTree = buildNestedGroups(state.filteredRows, state.groupByColumns, 0);
  const groupedItems = flattenGroupedRenderRows(groupedTree, 0, visibleHeaders);
  state.visibleRowIds = collectVisibleRowIdsFromGroupedNodes(groupedTree, 0);

  if (state.virtualizedRendering) {
    virtualState.mode = "grouped";
    virtualState.groupedItems = groupedItems;
    virtualState.groupedHeaders = visibleHeaders;
    renderVirtualizedGroupedRows();
    attachVirtualScrollHandler();
    updateMeta();
    return;
  }

  detachVirtualScrollHandler();
  const shouldShowProgress = Boolean(options.showProgress) || groupedItems.length >= RENDER_PROGRESS_MIN_ROWS;
  await appendItemsInBatches(tbody, groupedItems, appendGroupedRenderItem, {
    renderPassId,
    showProgress: shouldShowProgress,
    progressBase: options.progressBase ?? 0,
    progressSpan: options.progressSpan ?? 100,
    progressLabel: options.progressLabel || "Rendering rows"
  });

  if (renderPassId !== renderState.renderPassId) {
    return;
  }

  dataTable.appendChild(tbody);
  syncFocusCellInDom();
  syncRowDetailsTriggers();
  updateMeta();

  if (shouldShowProgress && !keepProgressVisible) {
    hideLoadingProgress();
  }
}

async function renderTable(options = {}) {
  const keepProgressVisible = Boolean(options.keepProgressVisible);
  const resetScrollPosition = Boolean(options.resetScrollPosition);
  const renderPassId = cancelPendingRender();

  if (resetScrollPosition) {
    if (options.scrollPosition) {
      renderState.pendingScrollRestore = {
        tabId: tabsState.activeTabId,
        position: options.scrollPosition
      };
    }
    resetTableScrollPosition();
  }

  if (!keepProgressVisible) {
    hideLoadingProgress();
  }

  dataTable.innerHTML = "";
  virtualState.lastRangeKey = "";
  applyWordWrapClass();
  rebuildFindMatches();

  // If grouping is active, delegate to grouped view
  if (state.groupByColumns.length) {
    detachVirtualScrollHandler();
    await renderGroupedView(options, renderPassId);
    if (renderPassId === renderState.renderPassId) {
      finishTableRender(options);
    }
    return;
  }

  if (!state.headers.length) {
    tableZone.classList.add("hidden");
    rowCount.textContent = "0";
    columnCount.textContent = "0";
    dataTable.style.width = "";
    return;
  }

  tableZone.classList.remove("hidden");

  const visibleHeaders = getVisibleHeaders();
  syncDataTableWidth(visibleHeaders);
  state.visibleRowIds = state.filteredRows.map((row) => row.__rowId);

  const colgroup = document.createElement("colgroup");
  const selectionCol = document.createElement("col");
  selectionCol.className = "selection-col";
  selectionCol.style.width = `${SELECTION_COLUMN_WIDTH}px`;
  colgroup.appendChild(selectionCol);

  if (state.showRowNumbers) {
    const rowNumberCol = document.createElement("col");
    rowNumberCol.className = "row-number-col";
    rowNumberCol.style.width = `${state.rowNumberWidth}px`;
    colgroup.appendChild(rowNumberCol);
  }

  visibleHeaders.forEach((header) => {
    const col = document.createElement("col");
    const index = state.headers.indexOf(header);
    col.dataset.header = header;
    col.dataset.colIndex = String(index);
    col.style.width = `${state.columnWidths[header]}px`;
    colgroup.appendChild(col);
  });

  dataTable.appendChild(colgroup);

  const thead = document.createElement("thead");
  appendTableHeader(thead, visibleHeaders);
  dataTable.appendChild(thead);

  if (state.virtualizedRendering) {
    virtualState.mode = "data";
    virtualState.groupedItems = [];
    virtualState.groupedHeaders = [];
    renderVirtualizedRows();
    attachVirtualScrollHandler();
    updateMeta();
    finishTableRender(options);
    return;
  }

  detachVirtualScrollHandler();

  const tbody = document.createElement("tbody");
  const shouldShowProgress = Boolean(options.showProgress) || state.filteredRows.length >= RENDER_PROGRESS_MIN_ROWS;
  await appendItemsInBatches(
    tbody,
    state.filteredRows,
    (fragment, row) => appendDataRow(fragment, row, visibleHeaders),
    {
      renderPassId,
      showProgress: shouldShowProgress,
      progressBase: options.progressBase ?? 0,
      progressSpan: options.progressSpan ?? 100,
      progressLabel: options.progressLabel || "Rendering rows"
    }
  );

  if (renderPassId !== renderState.renderPassId) {
    return;
  }

  dataTable.appendChild(tbody);
  syncFocusCellInDom();
  syncRowDetailsTriggers();
  updateMeta();
  finishTableRender(options);

  if (shouldShowProgress && !keepProgressVisible) {
    hideLoadingProgress();
  }
}

function renderVirtualizedRows() {
  if (!state.virtualizedRendering || state.groupByColumns.length) {
    return;
  }

  const visibleHeaders = getVisibleHeaders();
  const rowCountTotal = state.filteredRows.length;
  const viewportHeight = Math.max(120, tableScroll.clientHeight || 0);
  const scrollTop = tableScroll.scrollTop;
  const estimatedRowHeight = Math.max(24, virtualState.rowHeight);

  const startIndex = Math.max(0, Math.floor(scrollTop / estimatedRowHeight) - virtualState.overscan);
  const visibleCount = Math.ceil(viewportHeight / estimatedRowHeight) + virtualState.overscan * 2;
  const endIndex = Math.min(rowCountTotal, startIndex + visibleCount);
  const rangeKey = `${startIndex}:${endIndex}:${rowCountTotal}:${visibleHeaders.join("\u001f")}`;
  const existingBody = dataTable.querySelector("tbody");

  if (rangeKey === virtualState.lastRangeKey && existingBody) {
    return;
  }
  virtualState.lastRangeKey = rangeKey;

  const oldBody = existingBody;
  if (oldBody) {
    oldBody.remove();
  }

  const tbody = document.createElement("tbody");
  const colspan = visibleHeaders.length + getLeadingColumnCount();

  if (startIndex > 0) {
    const topSpacerRow = document.createElement("tr");
    const topSpacerCell = document.createElement("td");
    topSpacerCell.colSpan = colspan;
    topSpacerCell.style.height = `${startIndex * estimatedRowHeight}px`;
    topSpacerCell.style.padding = "0";
    topSpacerCell.style.border = "0";
    topSpacerCell.style.background = "transparent";
    topSpacerRow.appendChild(topSpacerCell);
    tbody.appendChild(topSpacerRow);
  }

  const fragment = document.createDocumentFragment();
  for (let i = startIndex; i < endIndex; i += 1) {
    appendDataRow(fragment, state.filteredRows[i], visibleHeaders);
  }
  tbody.appendChild(fragment);

  if (endIndex < rowCountTotal) {
    const bottomSpacerRow = document.createElement("tr");
    const bottomSpacerCell = document.createElement("td");
    bottomSpacerCell.colSpan = colspan;
    bottomSpacerCell.style.height = `${(rowCountTotal - endIndex) * estimatedRowHeight}px`;
    bottomSpacerCell.style.padding = "0";
    bottomSpacerCell.style.border = "0";
    bottomSpacerCell.style.background = "transparent";
    bottomSpacerRow.appendChild(bottomSpacerCell);
    tbody.appendChild(bottomSpacerRow);
  }

  dataTable.appendChild(tbody);

  const sampleRow = tbody.querySelector("tr td[data-row-id]")?.parentElement;
  if (sampleRow) {
    const measured = Math.round(sampleRow.getBoundingClientRect().height);
    if (measured >= 24 && measured <= 80) {
      virtualState.rowHeight = measured;
    }
  }
}

function renderVirtualizedGroupedRows() {
  if (!state.virtualizedRendering || virtualState.mode !== "grouped") {
    return;
  }

  const items = virtualState.groupedItems;
  const visibleHeaders = virtualState.groupedHeaders;
  const viewportHeight = Math.max(120, tableScroll.clientHeight || 0);
  const scrollTop = tableScroll.scrollTop;
  const estimatedRowHeight = Math.max(24, virtualState.rowHeight);
  const startIndex = Math.max(0, Math.floor(scrollTop / estimatedRowHeight) - virtualState.overscan);
  const visibleCount = Math.ceil(viewportHeight / estimatedRowHeight) + virtualState.overscan * 2;
  const endIndex = Math.min(items.length, startIndex + visibleCount);
  const rangeKey = `grouped:${startIndex}:${endIndex}:${items.length}:${visibleHeaders.join("\u001f")}`;
  const existingBody = dataTable.querySelector("tbody");

  if (rangeKey === virtualState.lastRangeKey && existingBody) {
    return;
  }
  virtualState.lastRangeKey = rangeKey;

  if (existingBody) {
    existingBody.remove();
  }

  const tbody = document.createElement("tbody");
  const colspan = visibleHeaders.length + getLeadingColumnCount();

  if (startIndex > 0) {
    appendVirtualSpacerRow(tbody, startIndex * estimatedRowHeight, colspan);
  }

  const fragment = document.createDocumentFragment();
  for (let index = startIndex; index < endIndex; index += 1) {
    appendGroupedRenderItem(fragment, items[index]);
  }
  tbody.appendChild(fragment);

  if (endIndex < items.length) {
    appendVirtualSpacerRow(tbody, (items.length - endIndex) * estimatedRowHeight, colspan);
  }

  dataTable.appendChild(tbody);
  updateVirtualRowHeight(tbody);
}

function appendVirtualSpacerRow(tbody, height, colspan) {
  const spacerRow = document.createElement("tr");
  const spacerCell = document.createElement("td");
  spacerCell.colSpan = colspan;
  spacerCell.style.height = `${height}px`;
  spacerCell.style.padding = "0";
  spacerCell.style.border = "0";
  spacerCell.style.background = "transparent";
  spacerRow.appendChild(spacerCell);
  tbody.appendChild(spacerRow);
}

function updateVirtualRowHeight(tbody) {
  const sampleRow = tbody.querySelector("tr td[data-row-id]")?.parentElement;
  if (!sampleRow) {
    return;
  }

  const measured = Math.round(sampleRow.getBoundingClientRect().height);
  if (measured >= 24 && measured <= 80) {
    virtualState.rowHeight = measured;
  }
}

function onVirtualScroll() {
  if (virtualState.scrollRaf) {
    return;
  }

  virtualState.scrollRaf = requestAnimationFrame(() => {
    virtualState.scrollRaf = null;
    if (virtualState.mode === "grouped") {
      renderVirtualizedGroupedRows();
    } else {
      renderVirtualizedRows();
    }
  });
}

function attachVirtualScrollHandler() {
  if (virtualState.scrollListenerAttached) {
    return;
  }
  tableScroll.addEventListener("scroll", onVirtualScroll);
  virtualState.scrollListenerAttached = true;
}

function detachVirtualScrollHandler() {
  if (virtualState.scrollRaf) {
    cancelAnimationFrame(virtualState.scrollRaf);
    virtualState.scrollRaf = null;
  }
  if (!virtualState.scrollListenerAttached) {
    return;
  }
  tableScroll.removeEventListener("scroll", onVirtualScroll);
  virtualState.scrollListenerAttached = false;
  virtualState.lastRangeKey = "";
  virtualState.mode = "";
  virtualState.groupedItems = [];
  virtualState.groupedHeaders = [];
}

function moveHeaderToVisiblePosition(draggedHeader, targetVisibleIndex) {
  if (!draggedHeader || targetVisibleIndex < 0) {
    return null;
  }

  const visibleHeaders = getVisibleHeaders();
  const fromVisibleIndex = visibleHeaders.indexOf(draggedHeader);
  if (fromVisibleIndex < 0) {
    return null;
  }

  const clampedTargetIndex = Math.max(0, Math.min(targetVisibleIndex, visibleHeaders.length));
  if (fromVisibleIndex === clampedTargetIndex || fromVisibleIndex + 1 === clampedTargetIndex) {
    return null;
  }

  const fromStateIndex = state.headers.indexOf(draggedHeader);
  if (fromStateIndex < 0) {
    return null;
  }

  let targetStateIndex;
  if (clampedTargetIndex === 0) {
    targetStateIndex = state.headers.indexOf(visibleHeaders[0]);
  } else if (clampedTargetIndex >= visibleHeaders.length) {
    targetStateIndex = state.headers.indexOf(visibleHeaders[visibleHeaders.length - 1]) + 1;
  } else {
    targetStateIndex = state.headers.indexOf(visibleHeaders[clampedTargetIndex]);
  }

  if (targetStateIndex < 0) {
    return null;
  }

  const headers = [...state.headers];
  const [moved] = headers.splice(fromStateIndex, 1);
  const insertAt = targetStateIndex > fromStateIndex ? targetStateIndex - 1 : targetStateIndex;
  if (insertAt === fromStateIndex) {
    return null;
  }

  headers.splice(insertAt, 0, moved);
  state.headers = headers;

  return {
    header: moved,
    fromVisibleIndex,
    targetVisibleIndex: clampedTargetIndex,
    visibleCount: visibleHeaders.length
  };
}

function syncRenderedColumnMetadata() {
  const renderedHeaders = Array.from(dataTable.querySelectorAll("thead th[data-header]"));
  renderedHeaders.forEach((th) => {
    const header = th.dataset.header;
    const stateIndex = state.headers.indexOf(header);
    th.style.width = `${state.columnWidths[header]}px`;

    const dragHandle = th.querySelector(".col-drag-handle");
    if (dragHandle) {
      dragHandle.dataset.colIndex = String(stateIndex);
    }

    const resizeHandle = th.querySelector(".resize-handle");
    if (resizeHandle) {
      resizeHandle.dataset.colIndex = String(stateIndex);
    }
  });

  const renderedCols = Array.from(dataTable.querySelectorAll("col[data-header]"));
  renderedCols.forEach((col) => {
    const header = col.dataset.header;
    col.dataset.colIndex = String(state.headers.indexOf(header));
    col.style.width = `${state.columnWidths[header]}px`;
  });
}

function moveRenderedColumnNodes(fromVisibleIndex, targetVisibleIndex, visibleCount) {
  const headerRow = dataTable.querySelector("thead tr");
  const colgroup = dataTable.querySelector("colgroup");
  const leadingOffset = getLeadingColumnCount();

  if (!headerRow || !colgroup) {
    return false;
  }

  const moveChild = (parent, offset) => {
    const fromChildIndex = fromVisibleIndex + offset;
    const movedNode = parent.children[fromChildIndex];
    if (!movedNode) {
      return false;
    }

    const referenceNode = targetVisibleIndex >= visibleCount ? null : parent.children[targetVisibleIndex + offset] || null;
    parent.insertBefore(movedNode, referenceNode);
    return true;
  };

  if (!moveChild(colgroup, leadingOffset) || !moveChild(headerRow, leadingOffset)) {
    return false;
  }

  const bodyRows = Array.from(dataTable.querySelectorAll("tbody tr"));
  bodyRows.forEach((row) => {
    if (row.children.length <= fromVisibleIndex + leadingOffset) {
      return;
    }

    const movedNode = row.children[fromVisibleIndex + leadingOffset];
    const referenceNode = targetVisibleIndex >= visibleCount ? null : row.children[targetVisibleIndex + leadingOffset] || null;
    row.insertBefore(movedNode, referenceNode);
  });

  syncRenderedColumnMetadata();
  return true;
}

function applyColumnReorder(draggedHeader, targetVisibleIndex) {
  const move = moveHeaderToVisiblePosition(draggedHeader, targetVisibleIndex);
  if (!move) {
    return;
  }


  if (!moveRenderedColumnNodes(move.fromVisibleIndex, move.targetVisibleIndex, move.visibleCount)) {
    renderTable();
  }
}

function calculatePinnedColumnLeftOffset(header) {
  let leftOffset = getLeadingTableWidth();
  for (const pinnedHeader of state.pinnedColumns) {
    if (pinnedHeader === header) {
      return leftOffset;
    }
    leftOffset += state.columnWidths[pinnedHeader] || 160;
  }
  return leftOffset;
}

function pinColumn(header) {
  if (!state.headers.includes(header) || state.pinnedColumns.includes(header)) {
    return;
  }
  state.pinnedColumns.push(header);
  renderTable();
}

function unpinColumn(header) {
  const index = state.pinnedColumns.indexOf(header);
  if (index >= 0) {
    state.pinnedColumns.splice(index, 1);
    renderTable();
  }
}

function hideColumn(header) {
  if (!state.headers.includes(header)) {
    return;
  }
  state.hiddenColumns.add(header);
  if (state.rowColorByColumn === header) {
    state.rowColorByColumn = "";
  }
  state.pinnedColumns = state.pinnedColumns.filter((h) => h !== header);
  renderTable();
}

function setRowColorByColumn(header) {
  if (!header || !state.headers.includes(header)) {
    return;
  }

  state.rowColorByColumn = header;
  renderTable();
  setStatus(`Row colouring enabled for ${header}.`, "ok");
}

function clearRowColorByColumn() {
  if (!state.rowColorByColumn) {
    return;
  }

  state.rowColorByColumn = "";
  renderTable();
  setStatus("Row colouring cleared.", "ok");
}

function hashTextToHue(value) {
  let hash = 0;
  const text = String(value || "");

  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }

  return hash % 360;
}

const SYSLOG_SEVERITY_HUES = {
  EMERG: 0,
  EMERGENCY: 0,
  PANIC: 0,
  ALERT: 4,
  CRIT: 8,
  CRITICAL: 8,
  FATAL: 8,
  ERR: 16,
  ERROR: 16,
  WARNING: 40,
  WARN: 40,
  NOTICE: 205,
  INFO: 195,
  INFORMATIONAL: 195,
  INFORMATION: 195,
  DEBUG: 225
};

function getSyslogSeverityHue(value) {
  const normalized = String(value || "").trim().toUpperCase();
  return Object.hasOwn(SYSLOG_SEVERITY_HUES, normalized)
    ? SYSLOG_SEVERITY_HUES[normalized]
    : null;
}

const GOLDEN_ANGLE = 137.508;
const rowColorAssignmentCache = { rows: null, length: -1, column: "", assignments: null };

// Gives each distinct value in the column its own hue (golden-angle spacing), with
// lightness/saturation tiers once hues start to crowd. Severity values keep fixed hues.
function getRowColorAssignments(column) {
  const cache = rowColorAssignmentCache;
  if (cache.assignments && cache.rows === state.rows && cache.length === state.rows.length && cache.column === column) {
    return cache.assignments;
  }

  const counts = new Map();
  state.rows.forEach((row) => {
    const value = String(row[column] || "").trim();
    if (value) {
      counts.set(value, (counts.get(value) || 0) + 1);
    }
  });

  const severityHues = [];
  const assignments = new Map();
  const others = [];
  [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .forEach(([value]) => {
      const hue = getSyslogSeverityHue(value);
      if (hue !== null) {
        assignments.set(value, { hue, tier: 0 });
        severityHues.push(hue);
      } else {
        others.push(value);
      }
    });

  const circularGap = (a, b) => {
    const diff = Math.abs(a - b) % 360;
    return Math.min(diff, 360 - diff);
  };
  const HUES_PER_TIER = 14;
  let hueIndex = 0;
  others.forEach((value, i) => {
    const tier = Math.floor(i / HUES_PER_TIER) % 3;
    let hue = (hueIndex * GOLDEN_ANGLE) % 360;
    let guard = 0;
    while (tier === 0 && severityHues.some((s) => circularGap(s, hue) < 12) && guard < 50) {
      hueIndex += 1;
      hue = (hueIndex * GOLDEN_ANGLE) % 360;
      guard += 1;
    }
    hueIndex += 1;
    assignments.set(value, { hue, tier });
  });

  cache.rows = state.rows;
  cache.length = state.rows.length;
  cache.column = column;
  cache.assignments = assignments;
  return assignments;
}

const ROW_COLOR_TIERS = {
  dark: [
    { s: 34, l: 33 },
    { s: 48, l: 24 },
    { s: 26, l: 42 }
  ],
  light: [
    { s: 88, l: 84 },
    { s: 70, l: 74 },
    { s: 90, l: 91 }
  ],
  other: [
    { s: 80, l: 92 },
    { s: 70, l: 84 },
    { s: 85, l: 96 }
  ]
};

function getRowColorStyleByValue(rawValue, column = state.rowColorByColumn) {
  const value = String(rawValue || "").trim();
  if (!value) {
    return null;
  }

  const assignment = getRowColorAssignments(column).get(value);
  const hue = assignment ? assignment.hue : hashTextToHue(value);
  const tier = assignment ? assignment.tier : 0;
  const isDarkTheme =
    state.theme === "dark" ||
    state.theme === "material-dark" ||
    state.theme === "adx-dark" ||
    state.theme === "ncurses-dark" ||
    state.theme === "neon-party" ||
    state.theme === "cyberpunk";

  const isLightTheme =
    state.theme === "light" ||
    state.theme === "material-light" ||
    state.theme === "adx-light" ||
    state.theme === "ncurses-light";

  if (isDarkTheme) {
    const { s, l } = ROW_COLOR_TIERS.dark[tier];
    return {
      bg: `hsla(${hue}, ${s}%, ${l}%, 0.52)`,
      hover: `hsla(${hue}, ${s + 2}%, ${l + 5}%, 0.62)`
    };
  }

  if (isLightTheme) {
    const { s, l } = ROW_COLOR_TIERS.light[tier];
    return {
      bg: `hsla(${hue}, ${s}%, ${l}%, 0.96)`,
      hover: `hsla(${hue}, ${s + 4}%, ${l - 6}%, 0.98)`
    };
  }

  const { s, l } = ROW_COLOR_TIERS.other[tier];
  return {
    bg: `hsla(${hue}, ${s}%, ${l}%, 0.95)`,
    hover: `hsla(${hue}, ${s + 2}%, ${l - 4}%, 0.98)`
  };
}

function applyRowColoring(tr, row) {
  if (!state.rowColorByColumn) {
    return;
  }

  const style = getRowColorStyleByValue(row[state.rowColorByColumn]);
  if (!style) {
    return;
  }

  tr.classList.add("row-value-colored");
  tr.style.setProperty("--row-value-bg", style.bg);
  tr.style.setProperty("--row-value-hover", style.hover);
}

function showColumnContextMenu(header, clientX, clientY) {
  columnContextState.header = header;
  columnContextState.clientX = clientX;
  columnContextState.clientY = clientY;

  columnContextMenu.classList.remove("hidden");

  const isPinned = state.pinnedColumns.includes(header);
  contextMenuPin.classList.toggle("hidden", isPinned);
  contextMenuUnpin.classList.toggle("hidden", !isPinned);
  const isActiveColorColumn = state.rowColorByColumn === header;
  contextMenuColorRows.classList.toggle("hidden", isActiveColorColumn);
  contextMenuClearRowColor.classList.toggle("hidden", !state.rowColorByColumn);
  positionContextMenu(columnContextMenu, clientX, clientY);
}

function hideColumnContextMenu() {
  columnContextMenu.classList.add("hidden");
  columnContextState.header = null;
}

function applyWordWrapClass() {
  dataTable.classList.remove("wrap", "no-wrap");
  dataTable.classList.add(state.wordWrap ? "wrap" : "no-wrap");
}

function onFilterInputKeyDown(event) {
  if (event.key !== "Enter") {
    return;
  }

  const header = event.target.dataset.header;
  const value = event.target.value.trim();

  if (!header) {
    return;
  }

  const current = normalizeFilterDefinition(state.filters[header]) || {
    operator: "contains",
    value: ""
  };

  if (filterOperatorNeedsValue(current.operator)) {
    if (value) {
      state.filters[header] = { ...current, value };
    } else {
      // Keep operator selection even when value is empty.
      state.filters[header] = { ...current, value: "" };
    }
  } else {
    state.filters[header] = { ...current, value: "" };
  }

  event.preventDefault();
  applyFilters();
  renderTable();
}

function onFilterOperatorChange(event) {
  const header = event.target.dataset.header;
  const operator = event.target.value;
  if (!header) {
    return;
  }

  const previous = normalizeFilterDefinition(state.filters[header]) || {
    operator: "contains",
    value: ""
  };

  const next = {
    operator,
    value: filterOperatorNeedsValue(operator) ? previous.value : ""
  };

  // Always retain operator choice in state; empty value rules are inactive until text is entered.
  state.filters[header] = next;

  const input = findFilterInputByHeader(header);
  if (input) {
    input.disabled = !filterOperatorNeedsValue(operator);
    input.placeholder = filterOperatorNeedsValue(operator) ? "" : "(no value needed)";
    if (!filterOperatorNeedsValue(operator)) {
      input.value = "";
    }
  }

  applyFilters();
  renderTable();
}

function applyFilters() {
  const filters = getActiveColumnFilters();
  const globalNeedle = state.globalSearch.trim().toLowerCase();
  const timeWindow = getActiveTimeWindowFilter();
  const hasColumnFilters = filters.length > 0;
  const hasGlobalSearch = globalNeedle.length > 0;
  const hasAdvancedSearch = Boolean(state.advancedSearchAst);
  const hasTimeWindow = Boolean(timeWindow);

  state.filteredRows = state.rows.filter((row) => {
    const columnsOk = !hasColumnFilters || filters.every(([header, rule]) => {
      return evaluateFilterRule(row[header], rule);
    });

    if (!columnsOk) {
      return false;
    }

    if (hasAdvancedSearch && !evaluateAdvancedQueryAst(state.advancedSearchAst, row)) {
      return false;
    }

    if (!hasGlobalSearch) {
      return !hasTimeWindow || rowMatchesTimeWindow(row, timeWindow);
    }

    const globalOk = state.headers.some((header) => {
      const value = (row[header] || "").toLowerCase();
      return value.includes(globalNeedle);
    });

    if (!globalOk) {
      return false;
    }

    if (!hasTimeWindow) {
      return true;
    }

    return rowMatchesTimeWindow(row, timeWindow);
  });

  applySort();
}

function onGlobalSearchInput(event) {
  state.globalSearch = event.target.value || "";
  scheduleGlobalSearchApply();
}

let advancedSearchDragDepth = 0;
let groupByZoneDragDepth = 0;

function hasAdvancedFieldDragType(event) {
  const types = event.dataTransfer?.types;
  if (!types) {
    return false;
  }
  return Array.from(types).includes(ADVANCED_FIELD_DRAG_MIME);
}

function getDraggedAdvancedField(event) {
  const dt = event.dataTransfer;
  if (!dt) {
    return "";
  }
  return dt.getData(ADVANCED_FIELD_DRAG_MIME) || dt.getData("text/plain") || "";
}

function setAdvancedSearchDropActive(isActive) {
  advancedSearchWrap.classList.toggle("drag-over", isActive);
}

function onHeaderTitleDragStart(event) {
  const header = event.currentTarget?.dataset?.header;
  if (!header || !event.dataTransfer) {
    return;
  }

  event.dataTransfer.effectAllowed = "copy";
  event.dataTransfer.setData(ADVANCED_FIELD_DRAG_MIME, header);
  event.dataTransfer.setData("text/plain", header);
}

function onHeaderTitleDragEnd() {
  advancedSearchDragDepth = 0;
  setAdvancedSearchDropActive(false);
}

function onAdvancedSearchDragEnter(event) {
  if (!hasAdvancedFieldDragType(event)) {
    return;
  }

  event.preventDefault();
  advancedSearchDragDepth += 1;
  setAdvancedSearchDropActive(true);
}

function onAdvancedSearchDragOver(event) {
  if (!hasAdvancedFieldDragType(event)) {
    return;
  }

  event.preventDefault();
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = "copy";
  }
  setAdvancedSearchDropActive(true);
}

function onAdvancedSearchDragLeave(event) {
  if (!hasAdvancedFieldDragType(event)) {
    return;
  }

  event.preventDefault();
  advancedSearchDragDepth = Math.max(0, advancedSearchDragDepth - 1);
  if (advancedSearchDragDepth === 0) {
    setAdvancedSearchDropActive(false);
  }
}

function needsQuotedAdvancedFieldName(header) {
  return /[\s()\:\"'=<>!\/]/.test(header);
}

function toAdvancedFieldToken(header) {
  const field = String(header || "").trim();
  if (!field) {
    return "";
  }
  if (needsQuotedAdvancedFieldName(field)) {
    const escaped = field.replace(/\\/g, "\\\\").replace(/\"/g, "\\\"");
    return `\"${escaped}\":`;
  }
  return `${field}:`;
}

function insertAdvancedFieldIntoQuery(header) {
  const token = toAdvancedFieldToken(header);
  if (!token) {
    return;
  }

  const input = advancedSearchInput;
  const start = Number.isFinite(input.selectionStart) ? input.selectionStart : input.value.length;
  const end = Number.isFinite(input.selectionEnd) ? input.selectionEnd : input.value.length;
  const before = input.value.slice(0, start);
  const after = input.value.slice(end);
  const needsJoiner = before.trim().length > 0 && !/[\s(]$/.test(before);
  const insertion = `${needsJoiner ? " AND " : ""}${token}`;

  input.value = `${before}${insertion}${after}`;
  const caret = before.length + insertion.length;
  input.focus();
  input.setSelectionRange(caret, caret);
  state.advancedSearch = input.value;
  setStatus(`Added ${header} to advanced query. Press Enter or Run to apply.`, "ok");
}

function onAdvancedSearchDrop(event) {
  const header = getDraggedAdvancedField(event);
  if (!header) {
    return;
  }

  event.preventDefault();
  advancedSearchDragDepth = 0;
  setAdvancedSearchDropActive(false);
  insertAdvancedFieldIntoQuery(header);
}

function onGroupByZoneDragEnter(event) {
  if (!hasAdvancedFieldDragType(event)) {
    return;
  }

  event.preventDefault();
  groupByZoneDragDepth += 1;
  groupByZone.dataset.dropActive = "true";
}

function onGroupByZoneDragOver(event) {
  if (!hasAdvancedFieldDragType(event)) {
    return;
  }

  event.preventDefault();
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = "copy";
  }
  groupByZone.dataset.dropActive = "true";
}

function onGroupByZoneDragLeave(event) {
  if (!hasAdvancedFieldDragType(event)) {
    return;
  }

  event.preventDefault();
  groupByZoneDragDepth = Math.max(0, groupByZoneDragDepth - 1);
  if (groupByZoneDragDepth === 0) {
    groupByZone.dataset.dropActive = "false";
  }
}

function onGroupByZoneDrop(event) {
  const header = getDraggedAdvancedField(event);
  if (!header) {
    return;
  }

  event.preventDefault();
  groupByZoneDragDepth = 0;
  groupByZone.dataset.dropActive = "false";

  if (!state.headers.includes(header)) {
    return;
  }

  if (!state.groupByColumns.includes(header)) {
    state.groupByColumns.push(header);
    state.expandedGroups.clear();
    renderGroupByChips();
    renderTable();
    setStatus(`Grouped by ${header}.`, "ok");
  }
}

function onAdvancedSearchInputKeyDown(event) {
  if (event.key !== "Enter") {
    return;
  }

  event.preventDefault();
  applyAdvancedSearchInput();
}

function applyAdvancedSearchInput() {
  state.advancedSearch = advancedSearchInput.value || "";
  const ast = compileAdvancedQuery();

  if (state.advancedSearch.trim() && ast === undefined) {
    setStatus(`Advanced query error: ${state.advancedSearchError}`, "warn");
    return;
  }

  state.advancedSearchAst = ast;
  applyFilters();
  renderTable();

  if (state.advancedSearch.trim()) {
    setStatus("Advanced query applied.", "ok");
  }
}

function clearAdvancedSearchQuery() {
  state.advancedSearch = "";
  state.advancedSearchAst = null;
  state.advancedSearchError = "";
  advancedSearchInput.value = "";
  advancedSearchInput.removeAttribute("aria-invalid");
  advancedSearchInput.title = "";
  applyFilters();
  renderTable();
  setStatus("Advanced query cleared.", "ok");
}

function toggleAdvancedSearchPanel() {
  const willShow = advancedSearchWrap.classList.contains("hidden");
  advancedSearchWrap.classList.toggle("hidden", !willShow);
  advancedSearchToggleBtn.setAttribute("aria-expanded", willShow ? "true" : "false");

  if (willShow) {
    advancedSearchInput.focus();
    advancedSearchInput.select();
  }
}

let globalSearchTimer = null;

function scheduleGlobalSearchApply() {
  if (globalSearchTimer) {
    clearTimeout(globalSearchTimer);
  }

  globalSearchTimer = setTimeout(() => {
    globalSearchTimer = null;
    applyFilters();
    renderTable();
  }, 160);
}

function applySort() {
  if (!state.sort.header || !state.sort.direction) {
    return;
  }

  state.filteredRows.sort(compareRowsByCurrentSort);
}

function onSortClick(event) {
  event.stopPropagation();
  const header = event.currentTarget.dataset.header;
  if (!header) {
    return;
  }

  const current = state.sort.header === header ? state.sort.direction : null;
  if (current === null) {
    state.sort = { header, direction: "asc" };
  } else if (current === "asc") {
    state.sort = { header, direction: "desc" };
  } else {
    state.sort = { header: null, direction: null };
  }

  applyFilters();
  renderTable();
}

function onRowSelectToggle(event) {
  const rowId = event.target.dataset.rowId;
  if (!rowId) {
    return;
  }

  if (event.target.checked) {
    state.selectedRowIds.add(rowId);
  } else {
    state.selectedRowIds.delete(rowId);
  }

  updateSelectedActionsVisibility();
}

function onToggleSelectAllVisible(event) {
  const visibleRowIds = state.visibleRowIds;

  if (event.target.checked) {
    visibleRowIds.forEach((rowId) => state.selectedRowIds.add(rowId));
  } else {
    visibleRowIds.forEach((rowId) => state.selectedRowIds.delete(rowId));
  }
  updateSelectedActionsVisibility();
  renderTable();
}

function areAllVisibleSelected() {
  const visibleRowIds = state.visibleRowIds;
  return visibleRowIds.length > 0 && visibleRowIds.every((rowId) => state.selectedRowIds.has(rowId));
}

function clearAllFilters() {
  if (!state.headers.length) {
    return;
  }
  state.filters = {};
  state.globalSearch = "";
  state.advancedSearch = "";
  state.advancedSearchAst = null;
  state.advancedSearchError = "";
  state.timeWindow.start = "";
  state.timeWindow.end = "";
  state.groupByColumns = [];
  state.expandedGroups.clear();
  state.hiddenColumns.clear();
  globalSearchInput.value = "";
  advancedSearchInput.value = "";
  advancedSearchInput.removeAttribute("aria-invalid");
  advancedSearchInput.title = "";
  timeWindowStartInput.value = "";
  timeWindowEndInput.value = "";
  renderGroupByChips();
  groupByZone.dataset.dropActive = "false";
  applyFilters();
  renderTable();
  setStatus("All filters cleared.", "ok");
}

function updateMeta() {
  rowCount.textContent = String(state.filteredRows.length);
  columnCount.textContent = String(state.headers.length);
}

function getSelectedRows() {
  return state.rows.filter((row) => state.selectedRowIds.has(row.__rowId));
}

function updateSelectedActionsVisibility() {
  const hasSelection = state.selectedRowIds.size > 0 || state.selectedCells.size > 0;
  copySelectedBtn.classList.toggle("hidden", !hasSelection);
  copySelectedMenuItem.classList.toggle("hidden", !hasSelection);
  copySelectedHtmlMenuItem.classList.toggle("hidden", !hasSelection);
}

async function onToggleGroupExpand(groupId) {
  const { scrollLeft, scrollTop } = tableScroll;

  if (state.expandedGroups.has(groupId)) {
    state.expandedGroups.delete(groupId);
  } else {
    state.expandedGroups.add(groupId);
  }

  await renderTable();
  tableScroll.scrollLeft = scrollLeft;
  tableScroll.scrollTop = scrollTop;
}

function clearGroupBy() {
  state.groupByColumns = [];
  state.expandedGroups.clear();
  renderGroupByChips();
  groupByZone.dataset.dropActive = "false";
  renderTable();
}

function clearHeaderDragClasses() {
  const ths = dataTable.querySelectorAll("thead th[data-header]");
  ths.forEach((th) => {
    th.classList.remove("is-dragging", "drag-drop-before", "drag-drop-after", "drop-target-left", "drop-target-right");
  });
}

function updateHeaderDropClasses(ths, toIndex, hoverIndex = -1) {
  ths.forEach((th) => {
    th.classList.remove("drag-drop-before", "drag-drop-after", "drop-target-left", "drop-target-right");
  });

  if (hoverIndex >= 0 && hoverIndex < ths.length) {
    if (toIndex === hoverIndex) {
      ths[hoverIndex].classList.add("drop-target-left");
    } else {
      ths[hoverIndex].classList.add("drop-target-right");
    }
  } else if (toIndex < ths.length) {
    ths[toIndex].classList.add("drop-target-left");
  } else if (toIndex >= ths.length && ths.length > 0) {
    ths[ths.length - 1].classList.add("drop-target-right");
  }
}

function createColumnDragGhost(header, clientX, clientY) {
  const ghost = document.createElement("div");
  ghost.className = "col-drag-ghost";
  ghost.innerHTML = `<span class="col-drag-ghost-icon">⋮⋮</span><span>${header}</span>`;
  document.body.appendChild(ghost);
  positionColumnDragGhost(ghost, clientX, clientY);
  return ghost;
}

function positionColumnDragGhost(ghost, clientX, clientY) {
  if (!ghost) {
    return;
  }

  ghost.style.left = `${clientX}px`;
  ghost.style.top = `${clientY}px`;
}

function updateColumnReorderIndicator(dragState, clientX) {
  dragState.lastClientX = clientX;
  const ths = Array.from(dataTable.querySelectorAll("thead th[data-header]"));
  if (!ths.length || !dragState.indicatorEl) {
    return;
  }

  let toIndex = ths.length;
  let hoverIndex = -1;
  let indicatorX = ths[ths.length - 1].getBoundingClientRect().right;

  for (let i = 0; i < ths.length; i++) {
    const rect = ths[i].getBoundingClientRect();
    if (clientX >= rect.left - HEADER_DRAG_DROP_RADIUS && clientX <= rect.right + HEADER_DRAG_DROP_RADIUS) {
      hoverIndex = i;
      const mid = rect.left + rect.width / 2;
      if (clientX <= mid) {
        toIndex = i;
        indicatorX = rect.left;
      } else {
        toIndex = i + 1;
        indicatorX = rect.right;
      }
      break;
    } else if (clientX < rect.left) {
      if (i === 0) {
        toIndex = 0;
        hoverIndex = 0;
        indicatorX = rect.left;
      }
      break;
    }
  }

  if (hoverIndex === -1 && clientX > ths[ths.length - 1].getBoundingClientRect().right) {
    toIndex = ths.length;
    hoverIndex = ths.length - 1;
    indicatorX = ths[ths.length - 1].getBoundingClientRect().right;
  }

  dragState.toIndex = toIndex;
  updateHeaderDropClasses(ths, toIndex, hoverIndex);

  const headerRow = dataTable.querySelector("thead tr");
  const headerRect = headerRow ? headerRow.getBoundingClientRect() : dataTable.getBoundingClientRect();
  dragState.indicatorEl.style.left = `${indicatorX}px`;
  dragState.indicatorEl.style.top = `${headerRect.top}px`;
  dragState.indicatorEl.style.height = `${headerRect.height}px`;
  dragState.indicatorEl.style.display = "block";
}

function hideColumnReorderIndicator(dragState) {
  if (dragState.indicatorEl) {
    dragState.indicatorEl.style.display = "none";
  }
  clearHeaderDragClasses();
}

function startColumnDragAutoScroll(dragState) {
  stopColumnDragAutoScroll(dragState);

  const step = () => {
    if (!dragState.active || !tableScroll) {
      dragState.autoScrollRaf = null;
      return;
    }

    const rect = tableScroll.getBoundingClientRect();
    const threshold = 44;
    const maxStep = 22;
    let delta = 0;

    if (dragState.lastClientX < rect.left + threshold) {
      const distance = rect.left + threshold - dragState.lastClientX;
      delta = -Math.ceil(Math.min(1, distance / threshold) * maxStep);
    } else if (dragState.lastClientX > rect.right - threshold) {
      const distance = dragState.lastClientX - (rect.right - threshold);
      delta = Math.ceil(Math.min(1, distance / threshold) * maxStep);
    }

    if (delta !== 0) {
      const previous = tableScroll.scrollLeft;
      tableScroll.scrollLeft += delta;
      if (tableScroll.scrollLeft !== previous && !dragState.insideDropZone && !dragState.insideAdvancedSearch) {
        updateColumnReorderIndicator(dragState, dragState.lastClientX);
      }
    }

    dragState.autoScrollRaf = requestAnimationFrame(step);
  };

  dragState.autoScrollRaf = requestAnimationFrame(step);
}

function stopColumnDragAutoScroll(dragState) {
  if (dragState.autoScrollRaf) {
    cancelAnimationFrame(dragState.autoScrollRaf);
    dragState.autoScrollRaf = null;
  }
}

function onGroupDragStart(event) {
  if (event.button !== 0 || colDragState.active || resizeState.activeHeader) {
    return;
  }

  const blocked = event.target.closest(".col-drag-handle, .col-sort-btn, .filter-input, .filter-operator, .resize-handle, input, button, select");
  if (blocked) {
    return;
  }

  const header = event.currentTarget.dataset.header;
  if (!header) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();

  clearHeaderDragClasses();
  groupDragState.active = true;
  groupDragState.header = header;
  groupDragState.insideDropZone = false;
  groupDragState.insideAdvancedSearch = false;
  groupDragState.toIndex = -1;

  groupDragState.ghostEl = createColumnDragGhost(header, event.clientX, event.clientY);

  const th = dataTable.querySelector(`thead th[data-header="${CSS.escape(header)}"]`);
  if (th) {
    th.classList.add("is-dragging");
  }

  const indicator = document.createElement("div");
  indicator.className = "col-drop-indicator";
  document.body.appendChild(indicator);
  groupDragState.indicatorEl = indicator;

  groupDragState.lastClientX = event.clientX;
  updateColumnReorderIndicator(groupDragState, event.clientX);
  startColumnDragAutoScroll(groupDragState);
  document.body.style.cursor = "grabbing";
  document.body.style.userSelect = "none";
}

function isInsideGroupDropZone(clientX, clientY) {
  const zoneRect = groupByZone.getBoundingClientRect();
  return (
    clientX >= zoneRect.left - HEADER_DRAG_DROP_RADIUS &&
    clientX <= zoneRect.right + HEADER_DRAG_DROP_RADIUS &&
    clientY >= zoneRect.top - HEADER_DRAG_DROP_RADIUS &&
    clientY <= zoneRect.bottom + HEADER_DRAG_DROP_RADIUS
  );
}

function isInsideAdvancedSearchDropZone(clientX, clientY) {
  if (advancedSearchWrap.classList.contains("hidden")) {
    return false;
  }

  const zoneRect = advancedSearchWrap.getBoundingClientRect();
  return (
    clientX >= zoneRect.left - HEADER_DRAG_DROP_RADIUS &&
    clientX <= zoneRect.right + HEADER_DRAG_DROP_RADIUS &&
    clientY >= zoneRect.top - HEADER_DRAG_DROP_RADIUS &&
    clientY <= zoneRect.bottom + HEADER_DRAG_DROP_RADIUS
  );
}

function onGroupDragMove(event) {
  if (!groupDragState.active) {
    return;
  }

  positionColumnDragGhost(groupDragState.ghostEl, event.clientX, event.clientY);
  groupDragState.lastClientX = event.clientX;

  const insideAdvancedSearch = isInsideAdvancedSearchDropZone(event.clientX, event.clientY);
  const inside = !insideAdvancedSearch && isInsideGroupDropZone(event.clientX, event.clientY);

  groupDragState.insideDropZone = inside;
  groupDragState.insideAdvancedSearch = insideAdvancedSearch;
  groupByZone.dataset.dropActive = inside ? "true" : "false";
  setAdvancedSearchDropActive(insideAdvancedSearch);

  if (inside || insideAdvancedSearch) {
    hideColumnReorderIndicator(groupDragState);
  } else {
    updateColumnReorderIndicator(groupDragState, event.clientX);
  }
}

function onGroupDragEnd(event) {
  if (!groupDragState.active) {
    return;
  }

  onGroupDragMove(event);
  clearHeaderDragClasses();

  if (groupDragState.insideAdvancedSearch && groupDragState.header) {
    insertAdvancedFieldIntoQuery(groupDragState.header);
  } else if (groupDragState.insideDropZone && groupDragState.header && state.headers.includes(groupDragState.header)) {
    if (!state.groupByColumns.includes(groupDragState.header)) {
      state.groupByColumns.push(groupDragState.header);
    }
    state.expandedGroups.clear();
    renderGroupByChips();
    renderTable();
  } else {
    reorderColumnsFromHeaderDrag();
  }

  if (groupDragState.ghostEl) {
    groupDragState.ghostEl.remove();
    groupDragState.ghostEl = null;
  }

  if (groupDragState.indicatorEl) {
    groupDragState.indicatorEl.remove();
    groupDragState.indicatorEl = null;
  }

  stopColumnDragAutoScroll(groupDragState);

  groupDragState.active = false;
  groupDragState.header = null;
  groupDragState.insideDropZone = false;
  groupDragState.insideAdvancedSearch = false;
  groupDragState.toIndex = -1;
  groupByZone.dataset.dropActive = "false";
  setAdvancedSearchDropActive(false);
  document.body.style.cursor = "";
  document.body.style.userSelect = "";
}

function reorderColumnsFromHeaderDrag() {
  const draggedHeader = groupDragState.header;
  const toVisibleIndex = groupDragState.toIndex;

  applyColumnReorder(draggedHeader, toVisibleIndex);
}

function onGroupChipDragStart(event) {
  const idx = Number(event.currentTarget.dataset.groupIndex);
  if (Number.isNaN(idx) || idx < 0) {
    return;
  }

  groupChipDragState.active = true;
  groupChipDragState.fromIndex = idx;
  groupChipDragState.toIndex = idx;
  event.dataTransfer.effectAllowed = "move";
  event.currentTarget.classList.add("dragging");
}

function onGroupChipDragOver(event) {
  if (!groupChipDragState.active) {
    return;
  }

  event.preventDefault();
  const idx = Number(event.currentTarget.dataset.groupIndex);
  if (!Number.isNaN(idx) && idx >= 0) {
    groupChipDragState.toIndex = idx;
  }
}

function onGroupChipDrop(event) {
  if (!groupChipDragState.active) {
    return;
  }

  event.preventDefault();
  finishGroupChipReorder();
}

function onGroupChipDragEnd(event) {
  event.currentTarget.classList.remove("dragging");
  if (!groupChipDragState.active) {
    return;
  }
  finishGroupChipReorder();
}

function finishGroupChipReorder() {
  const { fromIndex, toIndex } = groupChipDragState;

  groupChipDragState.active = false;
  groupChipDragState.fromIndex = -1;
  groupChipDragState.toIndex = -1;

  if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) {
    return;
  }

  const next = [...state.groupByColumns];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  state.groupByColumns = next;
  state.expandedGroups.clear();
  renderGroupByChips();
  renderTable();
}

function onRemoveGroupField(event) {
  event.stopPropagation();
  const header = event.currentTarget.dataset.header;
  if (!header) {
    return;
  }

  state.groupByColumns = state.groupByColumns.filter((h) => h !== header);
  state.expandedGroups.clear();
  renderGroupByChips();
  renderTable();
}

function onGroupListDragOver(event) {
  if (!groupChipDragState.active) {
    return;
  }

  event.preventDefault();
  groupChipDragState.toIndex = state.groupByColumns.length - 1;
}

function onGroupListDrop(event) {
  if (!groupChipDragState.active) {
    return;
  }

  event.preventDefault();
  finishGroupChipReorder();
}

function copySelectedRows() {
  const rows = getSelectedRows();
  if (!rows.length) {
    setStatus("No rows selected.", "warn");
    return;
  }
  copyRowsPlain(rows, "selected", false);
}

function copySelectedRowsAsHtml() {
  const rows = getSelectedRows();
  if (!rows.length) {
    setStatus("No rows selected.", "warn");
    return;
  }
  copyRowsAsHtml(rows, "selected");
}

function getSelectedCellTable() {
  const selectedRows = state.filteredRows.filter((row) =>
    getVisibleHeaders().some((header) => isCellSelected(row.__rowId, header))
  );
  const selectedHeaders = getVisibleHeaders().filter((header) =>
    selectedRows.some((row) => isCellSelected(row.__rowId, header))
  );

  if (!selectedRows.length || !selectedHeaders.length) {
    return null;
  }

  const rows = selectedRows.map((row) => Object.fromEntries(
    selectedHeaders.map((header) => [
      header,
      isCellSelected(row.__rowId, header) ? row[header] || "" : ""
    ])
  ));
  return { headers: selectedHeaders, rows };
}

function copySelectedCells() {
  const table = getSelectedCellTable();
  if (!table) {
    setStatus("No visible cells selected.", "warn");
    return;
  }

  const text = toTsvValuesOnly(table.headers, table.rows);
  copyTextToClipboard(text);
  flashSelectedCells();
}

async function copySelectedCellsAsHtml() {
  const table = getSelectedCellTable();
  if (!table) {
    setStatus("No visible cells selected.", "warn");
    return;
  }

  const text = toTsv(table.headers, table.rows);
  const html = toHtmlTable(table.headers, table.rows);
  await copyHtmlToClipboard(html, text, "Copied selected cells as HTML.");
  flashSelectedCells();
}

function flashSelectedCells() {
  const cells = dataTable.querySelectorAll("td.cell-selected");
  cells.forEach((cell) => {
    cell.classList.remove("cell-copy-flash");
    void cell.offsetWidth;
    cell.classList.add("cell-copy-flash");
  });
}

function copyVisibleRows() {
  if (!state.headers.length) {
    setStatus("Nothing to copy yet. Upload data first.", "warn");
    return;
  }
  if (!state.filteredRows.length) {
    setStatus("No rows match your current filters.", "warn");
    return;
  }
  copyRowsPlain(state.filteredRows, "visible");
}

function copyVisibleRowsAsHtml() {
  if (!state.headers.length) {
    setStatus("Nothing to copy yet. Upload data first.", "warn");
    return;
  }
  if (!state.filteredRows.length) {
    setStatus("No rows match your current filters.", "warn");
    return;
  }
  copyRowsAsHtml(state.filteredRows, "visible");
}

async function copyRowsPlain(rows, sourceLabel, includeHeaders = true) {
  const text = includeHeaders ? toTsv(state.headers, rows) : toTsvValuesOnly(state.headers, rows);
  try {
    await navigator.clipboard.writeText(text);
    setStatus(`Copied ${rows.length} ${sourceLabel} row${rows.length === 1 ? "" : "s"}.`, "ok");
  } catch (error) {
    console.error(error);
    fallbackCopy(text);
    setStatus("Clipboard API blocked, copied plain text via fallback.", "warn");
  }
}

async function copyRowsAsHtml(rows, sourceLabel) {
  const text = toTsv(state.headers, rows);
  const html = toHtmlTable(state.headers, rows);

  await copyHtmlToClipboard(
    html,
    text,
    `Copied ${rows.length} ${sourceLabel} row${rows.length === 1 ? "" : "s"} as HTML.`
  );
}

async function copyHtmlToClipboard(html, text, successMessage) {
  try {
    if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") {
      throw new Error("Rich clipboard support is unavailable.");
    }
    await navigator.clipboard.write([
      new ClipboardItem({
        "text/html": new Blob([html], { type: "text/html" }),
        "text/plain": new Blob([text], { type: "text/plain" })
      })
    ]);
    setStatus(successMessage, "ok");
  } catch (error) {
    console.error(error);
    fallbackCopy(text);
    setStatus("Rich clipboard access blocked, copied plain text instead.", "warn");
  }
}

function toHtmlTable(headers, rows) {
  const tableStyle = "border-collapse:collapse;font-family:Consolas,'Courier New',monospace;font-size:12px";
  const headerStyle = "border:1px solid #b7c6d9;background:#eaf2fb;color:#172b4d;padding:6px 8px;text-align:left;font-weight:600";
  const cellStyle = "border:1px solid #d5dde8;padding:5px 8px;text-align:left;vertical-align:top;white-space:pre-wrap";
  const head = headers.map((header) => `<th style="${headerStyle}">${escapeHtml(header)}</th>`).join("");
  const body = rows
    .map((row) => `<tr>${headers.map((header) => `<td style="${cellStyle}">${escapeHtml(String(row[header] || ""))}</td>`).join("")}</tr>`)
    .join("");
  return `<table style="${tableStyle}"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

function toTsv(headers, rows) {
  const lines = [headers.join("\t")];
  rows.forEach((row) => {
    const cols = headers.map((header) => sanitizeForTsv(row[header] || ""));
    lines.push(cols.join("\t"));
  });
  return lines.join("\n");
}

function toTsvValuesOnly(headers, rows) {
  const lines = [];
  rows.forEach((row) => {
    const cols = headers.map((header) => sanitizeForTsv(row[header] || ""));
    lines.push(cols.join("\t"));
  });
  return lines.join("\n");
}

function sanitizeForTsv(value) {
  return String(value).replace(/\t/g, " ").replace(/\r?\n/g, " ");
}

function fallbackCopy(text) {
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.setAttribute("readonly", "true");
  temp.style.position = "fixed";
  temp.style.opacity = "0";
  document.body.appendChild(temp);
  temp.select();
  document.execCommand("copy");
  document.body.removeChild(temp);
}

function onColumnResizeStart(event) {
  const header = event.target.dataset.header;
  const index = Number(event.target.dataset.colIndex);
  if (!header) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();
  resizeState.activeHeader = header;
  resizeState.activeIndex = Number.isNaN(index) ? state.headers.indexOf(header) : index;
  resizeState.startX = event.clientX;
  resizeState.startWidth = header === "__rowNumber" ? state.rowNumberWidth : state.columnWidths[header] || 160;
  document.body.style.cursor = "col-resize";
  document.body.style.userSelect = "none";
}

function onColumnResizeMove(event) {
  if (colDragState.active) {
    positionColumnDragGhost(colDragState.ghostEl, event.clientX, event.clientY);
    colDragState.lastClientX = event.clientX;
    const insideAdvancedSearch = isInsideAdvancedSearchDropZone(event.clientX, event.clientY);
    const inside = !insideAdvancedSearch && isInsideGroupDropZone(event.clientX, event.clientY);
    colDragState.insideDropZone = inside;
    colDragState.insideAdvancedSearch = insideAdvancedSearch;
    groupByZone.dataset.dropActive = inside ? "true" : "false";
    setAdvancedSearchDropActive(insideAdvancedSearch);
    if (inside || insideAdvancedSearch) {
      if (colDragState.indicatorEl) {
        colDragState.indicatorEl.style.display = "none";
      }
    } else {
      updateColumnReorderIndicator(colDragState, event.clientX);
    }
    return;
  }

  if (!resizeState.activeHeader) {
    return;
  }

  event.preventDefault();
  const delta = event.clientX - resizeState.startX;
  if (resizeState.activeHeader === "__rowNumber") {
    const nextWidth = Math.max(24, resizeState.startWidth + delta);
    state.rowNumberWidth = nextWidth;
    applyRowNumberWidth(nextWidth);
    syncDataTableWidth();
    return;
  }

  const nextWidth = Math.max(70, resizeState.startWidth + delta);

  state.columnWidths[resizeState.activeHeader] = nextWidth;
  applyColumnWidth(resizeState.activeIndex, nextWidth);
  syncDataTableWidth();
}

function onColumnResizeStop(event) {
  if (colDragState.active) {
    finishColDrag(event);
    return;
  }

  if (!resizeState.activeHeader) {
    return;
  }

  resizeState.activeHeader = null;
  resizeState.activeIndex = -1;
  document.body.style.cursor = "";
  document.body.style.userSelect = "";
}

function onColDragStart(event) {
  const idx = Number(event.currentTarget.dataset.colIndex);
  if (Number.isNaN(idx) || idx < 0) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();

  clearHeaderDragClasses();
  colDragState.active = true;
  colDragState.fromIndex = idx;
  colDragState.toIndex = idx;
  colDragState.insideDropZone = false;
  colDragState.insideAdvancedSearch = false;
  colDragState.lastClientX = event.clientX;

  const header = state.headers[idx];
  if (header) {
    const th = dataTable.querySelector(`thead th[data-header="${CSS.escape(header)}"]`);
    if (th) {
      th.classList.add("is-dragging");
    }

    colDragState.ghostEl = createColumnDragGhost(header, event.clientX, event.clientY);
  }

  const indicator = document.createElement("div");
  indicator.className = "col-drop-indicator";
  document.body.appendChild(indicator);
  colDragState.indicatorEl = indicator;

  startColumnDragAutoScroll(colDragState);
  updateColumnReorderIndicator(colDragState, event.clientX);

  document.body.style.cursor = "grabbing";
  document.body.style.userSelect = "none";
}

function finishColDrag(event) {
  const { fromIndex, toIndex, insideDropZone, insideAdvancedSearch } = colDragState;
  const draggedHeader = state.headers[fromIndex];
  const droppedInAdvancedSearch = event
    ? isInsideAdvancedSearchDropZone(event.clientX, event.clientY)
    : insideAdvancedSearch;
  const droppedInGroupZone = event
    ? !droppedInAdvancedSearch && isInsideGroupDropZone(event.clientX, event.clientY)
    : insideDropZone;

  stopColumnDragAutoScroll(colDragState);

  clearHeaderDragClasses();

  if (colDragState.indicatorEl) {
    colDragState.indicatorEl.remove();
    colDragState.indicatorEl = null;
  }

  if (colDragState.ghostEl) {
    colDragState.ghostEl.remove();
    colDragState.ghostEl = null;
  }

  colDragState.active = false;
  colDragState.fromIndex = -1;
  colDragState.toIndex = -1;
  colDragState.insideDropZone = false;
  colDragState.insideAdvancedSearch = false;
  groupByZone.dataset.dropActive = "false";
  setAdvancedSearchDropActive(false);
  document.body.style.cursor = "";
  document.body.style.userSelect = "";

  if (fromIndex < 0 || !draggedHeader) {
    return;
  }

  if (droppedInAdvancedSearch) {
    insertAdvancedFieldIntoQuery(draggedHeader);
    return;
  }

  if (droppedInGroupZone) {
    if (!state.groupByColumns.includes(draggedHeader)) {
      state.groupByColumns.push(draggedHeader);
      state.expandedGroups.clear();
      renderGroupByChips();
      renderTable();
    }
    return;
  }

  applyColumnReorder(draggedHeader, toIndex);
}

function applyColumnWidth(columnIndex, width) {
  const col = dataTable.querySelector(`col[data-col-index="${columnIndex}"]`);
  if (col) {
    col.style.width = `${width}px`;
  }

  if (columnIndex < 0) {
    return;
  }

  const th = dataTable.querySelectorAll("thead th")[columnIndex + 1];
  if (th) {
    th.style.width = `${width}px`;
  }
}

function setStatus(message, type) {
  statusNode.textContent = message;
  statusNode.classList.remove("warn", "ok");
  if (type) {
    statusNode.classList.add(type);
  }
}

function showLoadingProgress(percent, message) {
  if (!loadingSpinner || !loadingProgressWrap || !loadingProgressBar || !loadingProgressText) {
    return;
  }

  const safePercent = Math.max(0, Math.min(100, Math.round(percent)));
  loadingSpinner.classList.remove("hidden");
  loadingProgressWrap.classList.remove("hidden");
  loadingProgressBar.style.width = `${safePercent}%`;
  loadingProgressText.textContent = message || "Processing file...";
}

function hideLoadingProgress() {
  if (!loadingSpinner || !loadingProgressWrap || !loadingProgressBar) {
    return;
  }

  loadingSpinner.classList.add("hidden");
  loadingProgressWrap.classList.add("hidden");
  loadingProgressBar.style.width = "0%";
}
