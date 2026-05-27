import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import TextStyle from "@tiptap/extension-text-style";
import FontFamily from "@tiptap/extension-font-family";
import Placeholder from "@tiptap/extension-placeholder";
import Youtube from "@tiptap/extension-youtube";
import { Markdown } from "tiptap-markdown";

const AlignedImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      textAlign: {
        default: null,
        parseHTML: (el) => (el as HTMLElement).style.textAlign || null,
        renderHTML: (attrs: { textAlign?: string | null }) => {
          if (!attrs.textAlign) return {};
          const marginLeft = attrs.textAlign === "left" ? "0" : "auto";
          const marginRight = attrs.textAlign === "right" ? "0" : "auto";
          return {
            style: `display: block; margin-left: ${marginLeft}; margin-right: ${marginRight};`,
          };
        },
      },
    };
  },
});

export function makeExtensions(opts: { placeholder: string }) {
  return [
    StarterKit.configure({
      heading: { levels: [1, 2, 3] },
      paragraph: { HTMLAttributes: { class: "tiptap-block" } },
      codeBlock: { HTMLAttributes: { class: "tiptap-code-block" } },
    }),
    Underline,
    Link.configure({
      openOnClick: false,
      autolink: true,
      HTMLAttributes: {
        class: "tiptap-link",
        target: "_blank",
        rel: "noopener noreferrer nofollow",
      },
    }),
    AlignedImage.configure({
      inline: false,
      allowBase64: false,
      HTMLAttributes: { class: "tiptap-image" },
    }),
    TextAlign.configure({ types: ["heading", "paragraph"] }),
    TextStyle,
    FontFamily.configure({ types: ["textStyle"] }),
    Placeholder.configure({ placeholder: opts.placeholder }),
    Youtube.configure({
      controls: true,
      nocookie: true,
      modestBranding: true,
      width: 640,
      height: 360,
    }),
    Markdown.configure({
      html: true,
      transformPastedText: true,
      transformCopiedText: false,
      breaks: false,
      linkify: true,
    }),
  ];
}
