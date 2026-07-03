import { vi } from "vitest";
 vi.mock("framer-motion", () => ({
  motion: {
    div: "div",
    span: "span",
    p: "p",
    h1: "h1",
    h2: "h2",
    h3: "h3",
    section: "section",
    article: "article",
    main: "main",
    header: "header",
    footer: "footer",
    nav: "nav",
    aside: "aside",
    form: "form",
    button: "button",
    ul: "ul",
    ol: "ol",
    li: "li",
  },
  AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
}))
