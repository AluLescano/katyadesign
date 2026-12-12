import type { MDXComponents } from "mdx/types"

import { fira } from "@/ui/fonts"

// Styles for the HTML that .mdx pages produce (the app policies in app/(apps)).
// Next requires this file at the project root for MDX to work in the App Router.
// They read like a Markdown file open in the site's editor: headings in Fira Code with
// their #, ## or ### mark in lilac, and "-" bullets. Body text stays in Outfit, since long
// reading in a monospaced font is tiring. The marks are decoration, hidden from screen readers.

const lilac = "text-[#a082ff]"
const linkClass = "text-[#4be1ff] underline underline-offset-2 hover:text-white"

function Mark({ children }: { children: string }) {
  return (
    <span aria-hidden="true" className={`${lilac} mr-2`}>
      {children}
    </span>
  )
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children, ...props }) => (
      <h1 className={`${fira.className} mb-2 text-2xl font-semibold text-white md:text-3xl`} {...props}>
        <Mark>#</Mark>
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2 className={`${fira.className} mt-10 mb-3 text-xl font-semibold text-white`} {...props}>
        <Mark>##</Mark>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 className={`${fira.className} mt-6 mb-2 text-base font-semibold text-[#4be1ff]`} {...props}>
        <Mark>###</Mark>
        {children}
      </h3>
    ),
    p: (props) => <p className="my-3 leading-relaxed" {...props} />,
    ul: (props) => <ul className="my-3 list-['-__'] space-y-2 pl-6 marker:text-[#a082ff]" {...props} />,
    ol: (props) => <ol className="my-3 list-decimal space-y-2 pl-6 marker:text-[#a082ff]" {...props} />,
    li: (props) => <li className="leading-relaxed" {...props} />,
    em: (props) => <em className={`${fira.className} text-sm not-italic text-white/60`} {...props} />,
    strong: (props) => <strong className="font-semibold text-white" {...props} />,
    hr: (props) => <hr className="my-8 border-white/20" {...props} />,
    a: ({ href = "", ...props }) =>
      href.startsWith("http") ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass} {...props} />
      ) : (
        <a href={href} className={linkClass} {...props} />
      ),
    ...components,
  }
}
