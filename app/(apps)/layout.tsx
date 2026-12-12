// Shared layout for every app's legal pages (e.g. /aldia/privacidad).
// The (apps) folder is a route group: it doesn't show up in the URL.
// Styled as a Markdown file open in the site's editor: it hangs off the navbar like
// every other section, with the same tab bar. The text pane is solid, not glass,
// so long text stays readable over the background.

import Tab from "@/ui/Bars/Tab/tab"
import { appsTabConfig } from "@/config/tabConfig"
import { fira } from "@/ui/fonts"

import styles from "./apps.module.scss"

export default function AppsLayout({ children }: { children: React.ReactNode }) {
  const { editorWindow, editorPane, doc, statusBar } = styles

  return (
    <div className={editorWindow}>
      <Tab config={appsTabConfig} />
      <div className={editorPane}>
        <article className={doc}>{children}</article>
      </div>
      <div className={`${fira.className} ${statusBar}`} aria-hidden="true">
        <span>Markdown</span>
        <span>UTF-8</span>
        <span>es-AR</span>
      </div>
    </div>
  )
}
