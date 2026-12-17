import type { ReactNode, RefObject } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Blocks,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Loader2,
  Mic,
  PanelLeft,
  PanelRight,
  Plus,
  Search,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import "./antigravity-shell.css";

export interface AntigravityShellChrome {
  newConversation?: string;
  automations: string;
  plugins?: string;
  threads: string;
  now: string;
  settings: string;
  composerPlaceholder?: string;
  updating: string;
}

export interface AntigravityShellThread {
  id: string;
  title: string;
  active: boolean;
  onSelect?: () => void;
}

export interface AntigravityShellTab {
  id: string;
  brand?: string;
  title: string;
  active: boolean;
  onSelect?: () => void;
}

export interface AntigravityPinnedApp {
  label: string;
  badge?: ReactNode;
}

export interface AntigravityShellProps {
  sectionId: string;
  headingId: string;
  sectionClassName?: string;
  windowClassName?: string;
  eyebrow?: string;
  title?: string;
  introAction?: ReactNode;
  chrome: AntigravityShellChrome;
  threads: readonly AntigravityShellThread[];
  chatTitle: string;
  folderName: string;
  panelOpen: boolean;
  sidebarCollapsed: boolean;
  onSidebarCollapsedChange: (collapsed: boolean) => void;
  mobilePane: "chat" | "board";
  onMobilePaneChange: (pane: "chat" | "board") => void;
  extraChatActions?: ReactNode;
  messagesRef: RefObject<HTMLDivElement | null>;
  messages: ReactNode;
  composerState: "ready" | "working" | "idle";
  composerContent?: ReactNode;
  sendAriaLabel?: string;
  onSend?: () => void;
  atlasTabs: readonly AntigravityShellTab[];
  atlasTabsAriaLabel?: string;
  atlasUpdating?: boolean;
  canvasStageRef?: RefObject<HTMLDivElement | null>;
  atlasStageContent: ReactNode;
  cursor?: { left: string; top: string } | null;
  windowDataAttrs?: Record<string, string | number | undefined>;
  brandName?: string;
  brandIcon?: ReactNode;
  modelLabel?: string;
  modeLabel?: string;
  panelBrand?: string;
  pinnedApp?: AntigravityPinnedApp;
  cursorLabel?: string;
  cursorIcon?: ReactNode;
  completionBanner?: ReactNode;
}

function DefaultBrandIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 2L13.5 13.5L10.8 13.5L8 7.5L5.2 13.5L2.5 13.5L8 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function AntigravityToolRow({
  summary,
  done,
}: {
  summary: string;
  done: boolean;
}) {
  return (
    <div className={`codex-demo-tool-row${done ? " done" : " running"}`}>
      {done ? (
        <Check
          size={13}
          className="codex-demo-tool-icon done"
          aria-hidden="true"
        />
      ) : (
        <Loader2
          size={13}
          className="codex-demo-tool-icon spin"
          aria-hidden="true"
        />
      )}
      <span className="codex-demo-tool-summary">{summary}</span>
      <ChevronRight
        size={12}
        className="codex-demo-tool-chevron"
        aria-hidden="true"
      />
    </div>
  );
}

export function AntigravityShell({
  sectionId,
  headingId,
  sectionClassName = "codex-demo-section",
  windowClassName = "",
  eyebrow,
  title,
  introAction,
  chrome,
  threads,
  chatTitle,
  folderName,
  panelOpen,
  sidebarCollapsed,
  onSidebarCollapsedChange,
  mobilePane,
  onMobilePaneChange,
  extraChatActions,
  messagesRef,
  messages,
  composerState,
  composerContent,
  sendAriaLabel = "Send message",
  onSend,
  atlasTabs,
  atlasTabsAriaLabel = "Side panel tabs",
  atlasUpdating = false,
  canvasStageRef,
  atlasStageContent,
  cursor,
  windowDataAttrs,
  brandName = "Antigravity",
  brandIcon,
  modelLabel = "Gemini 3.1 Pro",
  modeLabel = "Turbo",
  panelBrand = "App",
  pinnedApp,
  cursorLabel,
  cursorIcon,
  completionBanner,
}: AntigravityShellProps) {
  const placeholder =
    chrome.composerPlaceholder ?? "Ask anything, @ to mention, / for actions";
  const resolvedBrandIcon = brandIcon ?? <DefaultBrandIcon />;
  const resolvedCursorLabel = cursorLabel ?? brandName;
  const resolvedCursorIcon = cursorIcon ?? resolvedBrandIcon;

  return (
    <section
      id={sectionId}
      className={sectionClassName}
      aria-labelledby={headingId}
    >
      {(eyebrow || title) && (
        <div className="codex-demo-intro">
          <div>
            {eyebrow && <p className="welcome-eyebrow">{eyebrow}</p>}
            {title && <h2 id={headingId}>{title}</h2>}
          </div>
          {introAction}
        </div>
      )}

      <div className="codex-demo-window-wrap">
        <div
          className={`codex-demo-window agy-shell-window${windowClassName ? ` ${windowClassName}` : ""}${panelOpen ? " panel-open" : ""}${sidebarCollapsed ? " sidebar-collapsed" : ""}`}
          data-client="antigravity"
          data-mobile-pane={mobilePane}
          {...windowDataAttrs}
        >
          <header className="agy-topbar">
            <div
              className={`agy-topbar-left${sidebarCollapsed ? " collapsed" : ""}`}
            >
              <button
                type="button"
                className="agy-icon-btn"
                onClick={() => onSidebarCollapsedChange(!sidebarCollapsed)}
                aria-label={
                  sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
                }
                title={
                  sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
                }
              >
                <PanelLeft size={14} aria-hidden="true" />
              </button>
              <span className="agy-nav-arrows" aria-hidden="true">
                <ArrowLeft size={13} />
                <ArrowRight size={13} />
              </span>
              <span className="agy-icon-btn is-static" aria-hidden="true">
                <Search size={13} />
              </span>
            </div>

            <div className="agy-topbar-chat">
              <div className="agy-breadcrumb">
                <span className="agy-crumb-folder">{folderName}</span>
                <span className="agy-crumb-sep" aria-hidden="true">
                  /
                </span>
                <span className="agy-crumb-title">{chatTitle}</span>
              </div>

              <div className="agy-topbar-actions">
                {panelOpen && (
                  <div
                    className="codex-demo-mobile-switch agy-mobile-switch"
                    role="tablist"
                    aria-label="View pane"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mobilePane === "chat"}
                      className={mobilePane === "chat" ? "active" : ""}
                      onClick={() => onMobilePaneChange("chat")}
                    >
                      Chat
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mobilePane === "board"}
                      className={mobilePane === "board" ? "active" : ""}
                      onClick={() => onMobilePaneChange("board")}
                    >
                      {panelBrand}
                    </button>
                  </div>
                )}
                {extraChatActions}
                <span
                  className={`agy-icon-btn is-static${panelOpen ? " active" : ""}`}
                  aria-hidden="true"
                >
                  <PanelRight size={14} />
                </span>
              </div>
            </div>

            <div
              className={`agy-topbar-aux${panelOpen ? " open" : ""}`}
              aria-hidden={!panelOpen}
            >
              <div
                className="agy-aux-tabs"
                role="tablist"
                aria-label={atlasTabsAriaLabel}
              >
                {atlasTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={tab.active}
                    className={`agy-aux-tab${tab.active ? " active" : ""}`}
                    onClick={tab.onSelect}
                  >
                    <span className="agy-app-badge" aria-hidden="true">
                      {pinnedApp?.badge ?? (tab.brand ?? panelBrand).slice(0, 1)}
                    </span>
                    <span className="agy-aux-tab-brand">
                      {tab.brand ?? panelBrand}
                    </span>
                    {atlasTabs.length > 1 && (
                      <span className="agy-aux-tab-title">{tab.title}</span>
                    )}
                    <span className="agy-aux-tab-close" aria-hidden="true">
                      <X size={11} />
                    </span>
                  </button>
                ))}
                <span className="agy-aux-add" aria-hidden="true">
                  <Plus size={12} />
                </span>
              </div>
              {atlasUpdating && (
                <span className="agy-aux-status">{chrome.updating}</span>
              )}
              <div className="agy-win-controls" aria-hidden="true">
                <span className="agy-win-btn">
                  <svg width="11" height="11" viewBox="0 0 13 13" fill="none">
                    <path
                      d="M1.5 6.5h10"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="agy-win-btn">
                  <svg width="11" height="11" viewBox="0 0 13 13" fill="none">
                    <rect
                      x="1.8"
                      y="1.8"
                      width="9.4"
                      height="9.4"
                      rx="1.5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>
                </span>
                <span className="agy-win-btn is-close">
                  <svg width="11" height="11" viewBox="0 0 13 13" fill="none">
                    <path
                      d="M2.2 2.2l8.6 8.6M10.8 2.2l-8.6 8.6"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </header>

          <div className="codex-demo-body agy-body">
            <aside
              className={`codex-demo-sidebar agy-sidebar${sidebarCollapsed ? " collapsed" : ""}`}
              aria-label={`${brandName} sidebar`}
            >
              {sidebarCollapsed ? (
                <>
                  <nav className="agy-rail-nav" aria-label="Workspace">
                    <span className="agy-rail-item" aria-hidden="true">
                      <Plus size={15} />
                    </span>
                    <span className="agy-rail-item" aria-hidden="true">
                      <Clock size={15} />
                    </span>
                    <span className="agy-rail-item" aria-hidden="true">
                      <Blocks size={15} />
                    </span>
                    {pinnedApp && (
                      <span className="agy-rail-item active" aria-hidden="true">
                        <span className="agy-app-badge">
                          {pinnedApp.badge ?? pinnedApp.label.slice(0, 1)}
                        </span>
                      </span>
                    )}
                  </nav>
                  <div className="agy-rail-bottom" aria-hidden="true">
                    <span className="agy-rail-item">
                      <Settings size={15} />
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <nav className="agy-nav" aria-label="Workspace">
                    <div className="agy-nav-item">
                      <Plus size={14} aria-hidden="true" />
                      <span>{chrome.newConversation ?? "New Conversation"}</span>
                    </div>
                    <div className="agy-nav-item">
                      <Clock size={14} aria-hidden="true" />
                      <span>{chrome.automations}</span>
                    </div>
                    <div className="agy-nav-item">
                      <Blocks size={14} aria-hidden="true" />
                      <span>{chrome.plugins ?? "Plugins"}</span>
                    </div>
                    {pinnedApp && (
                      <div className="agy-nav-item is-pinned-app">
                        <span className="agy-app-badge" aria-hidden="true">
                          {pinnedApp.badge ?? pinnedApp.label.slice(0, 1)}
                        </span>
                        <span>{pinnedApp.label}</span>
                      </div>
                    )}
                  </nav>

                  <div className="agy-sidebar-section">{chrome.threads}</div>
                  <ul className="agy-thread-list">
                    {threads.map((item) => (
                      <li key={item.id}>
                        {item.onSelect ? (
                          <button
                            type="button"
                            className={`agy-thread-item${item.active ? " active" : ""}`}
                            aria-current={item.active ? "true" : undefined}
                            onClick={item.onSelect}
                          >
                            <span className="agy-thread-title">
                              {item.title}
                            </span>
                            <span className="agy-thread-time">
                              {chrome.now}
                            </span>
                          </button>
                        ) : (
                          <div
                            className={`agy-thread-item${item.active ? " active" : ""}`}
                          >
                            <span className="agy-thread-title">
                              {item.title}
                            </span>
                            <span className="agy-thread-time">
                              {chrome.now}
                            </span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>

                  <div className="agy-sidebar-bottom">
                    <div className="agy-brand-footer" aria-hidden="true">
                      {resolvedBrandIcon}
                      <span>{brandName}</span>
                    </div>
                    <div className="agy-nav-item">
                      <Settings size={14} aria-hidden="true" />
                      <span>{chrome.settings}</span>
                    </div>
                  </div>
                </>
              )}
            </aside>

            <div
              className="codex-demo-chat agy-chat"
              aria-label={`${brandName} conversation`}
            >
              <div
                ref={messagesRef}
                className="codex-demo-messages agy-messages"
                tabIndex={0}
                aria-label="Conversation transcript"
              >
                <div className="codex-demo-messages-inner">{messages}</div>
              </div>

              <div className="agy-composer-wrap">
                <div
                  className={`agy-composer${composerState === "ready" ? " ready" : ""}`}
                >
                  {composerState === "ready" && composerContent ? (
                    <div className="agy-composer-text">{composerContent}</div>
                  ) : (
                    <div className="agy-composer-placeholder">{placeholder}</div>
                  )}

                  <div className="agy-composer-bar">
                    <div className="agy-composer-left">
                      <span className="agy-composer-plus" aria-hidden="true">
                        <Plus size={13} />
                      </span>
                      <span className="agy-model-pill" aria-hidden="true">
                        <Sparkles size={12} />
                        <span>{modelLabel}</span>
                        <ChevronDown size={11} />
                      </span>
                    </div>

                    <div className="agy-composer-right">
                      <span className="agy-mode-pill" aria-hidden="true">
                        <span>{modeLabel}</span>
                        <ChevronDown size={11} />
                      </span>
                      <span className="agy-mic-btn" aria-hidden="true">
                        <Mic size={13} />
                      </span>
                      {composerState === "ready" && onSend ? (
                        <button
                          type="button"
                          className="codex-demo-send-btn agy-send-btn codex-demo-target-ring"
                          aria-label={sendAriaLabel}
                          onClick={onSend}
                        >
                          <ArrowUp size={14} aria-hidden="true" />
                        </button>
                      ) : composerState === "working" ? (
                        <button
                          type="button"
                          className="codex-demo-send-btn agy-send-btn working"
                          disabled
                          aria-label="Working"
                        >
                          <span className="agy-stop-square" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="codex-demo-send-btn agy-send-btn muted"
                          disabled
                          aria-label="Send message"
                        >
                          <ArrowUp size={14} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <section
              className={`codex-demo-atlas agy-atlas${panelOpen ? " open" : ""}`}
              aria-label="Side panel"
              aria-hidden={!panelOpen}
            >
              <div ref={canvasStageRef} className="codex-demo-canvas-stage">
                {atlasStageContent}

                {cursor && (
                  <div
                    className="codex-demo-cursor"
                    style={{ left: cursor.left, top: cursor.top }}
                    aria-hidden="true"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M2.5 1.5L13.5 7.2L8.1 8.8L6.2 14L2.5 1.5Z"
                        fill="#18181B"
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="codex-demo-cursor-tag">
                      {resolvedCursorIcon}
                      <span>{resolvedCursorLabel}</span>
                    </span>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
        {completionBanner}
      </div>
    </section>
  );
}
