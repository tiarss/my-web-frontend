"use client";

import { useEffect, useRef } from "react";
import { useEditor, EditorContent, type Content } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Code,
  CodeSquare,
  Heading1,
  Heading2,
  Heading3,
  Italic,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo,
  Strikethrough,
  Undo,
} from "lucide-react";
import { cn } from "@/helpers/cn";

interface TiptapEditorProps {
  initialContent?: unknown;
  onChange: (value: { json: unknown; html: string }) => void;
  placeholder?: string;
  embedded?: boolean;
  minHeightClassName?: string;
}

interface ToolbarItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  isActive?: () => boolean;
  disabled?: () => boolean;
}

export function TiptapEditor({
  initialContent,
  onChange,
  placeholder = "Mulai menulis catatan di sini... (gunakan # untuk heading, - untuk list, > untuk quote)",
  embedded = false,
  minHeightClassName = "min-h-[460px]",
}: TiptapEditorProps) {
  const hydratedRef = useRef(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Placeholder.configure({
        placeholder,
        emptyEditorClass:
          "before:content-[attr(data-placeholder)] before:text-muted-foreground before:float-left before:pointer-events-none before:h-0",
      }),
    ],
    content: (initialContent as Content) ?? "",
    editorProps: {
      attributes: {
        class: cn(
          "prose prose-neutral max-w-none focus:outline-none prose-headings:font-semibold prose-headings:tracking-tight prose-code:font-mono prose-code:text-sm prose-pre:bg-neutral-900 prose-pre:text-neutral-100",
          minHeightClassName
        ),
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      onChange({
        json: currentEditor.getJSON(),
        html: currentEditor.getHTML(),
      });
    },
  });

  useEffect(() => {
    if (!editor || hydratedRef.current || !initialContent) return;
    hydratedRef.current = true;
    editor.commands.setContent(initialContent as Content, false);
  }, [editor, initialContent]);

  if (!editor) {
    return (
      <div className="min-h-[420px] rounded-xl border border-border bg-card p-6 animate-pulse" />
    );
  }

  const toolbarGroups: ToolbarItem[][] = [
    [
      {
        label: "Heading 1",
        icon: Heading1,
        action: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
        isActive: () => editor.isActive("heading", { level: 1 }),
      },
      {
        label: "Heading 2",
        icon: Heading2,
        action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
        isActive: () => editor.isActive("heading", { level: 2 }),
      },
      {
        label: "Heading 3",
        icon: Heading3,
        action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
        isActive: () => editor.isActive("heading", { level: 3 }),
      },
    ],
    [
      {
        label: "Bold",
        icon: Bold,
        action: () => editor.chain().focus().toggleBold().run(),
        isActive: () => editor.isActive("bold"),
      },
      {
        label: "Italic",
        icon: Italic,
        action: () => editor.chain().focus().toggleItalic().run(),
        isActive: () => editor.isActive("italic"),
      },
      {
        label: "Strikethrough",
        icon: Strikethrough,
        action: () => editor.chain().focus().toggleStrike().run(),
        isActive: () => editor.isActive("strike"),
      },
      {
        label: "Inline Code",
        icon: Code,
        action: () => editor.chain().focus().toggleCode().run(),
        isActive: () => editor.isActive("code"),
      },
    ],
    [
      {
        label: "Bullet List",
        icon: List,
        action: () => editor.chain().focus().toggleBulletList().run(),
        isActive: () => editor.isActive("bulletList"),
      },
      {
        label: "Ordered List",
        icon: ListOrdered,
        action: () => editor.chain().focus().toggleOrderedList().run(),
        isActive: () => editor.isActive("orderedList"),
      },
      {
        label: "Blockquote",
        icon: Quote,
        action: () => editor.chain().focus().toggleBlockquote().run(),
        isActive: () => editor.isActive("blockquote"),
      },
      {
        label: "Code Block",
        icon: CodeSquare,
        action: () => editor.chain().focus().toggleCodeBlock().run(),
        isActive: () => editor.isActive("codeBlock"),
      },
      {
        label: "Divider",
        icon: Minus,
        action: () => editor.chain().focus().setHorizontalRule().run(),
      },
    ],
    [
      {
        label: "Undo",
        icon: Undo,
        action: () => editor.chain().focus().undo().run(),
        disabled: () => !editor.can().undo(),
      },
      {
        label: "Redo",
        icon: Redo,
        action: () => editor.chain().focus().redo().run(),
        disabled: () => !editor.can().redo(),
      },
    ],
  ];

  return (
    <div
      className={cn(
        "bg-card overflow-hidden",
        !embedded && "rounded-xl border border-border"
      )}
    >
      <div className="flex flex-wrap items-center gap-1 border-b border-border bg-background/60 px-4 py-2">
        {toolbarGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="flex items-center gap-0.5">
            {groupIndex > 0 && (
              <div className="mx-1.5 h-4 w-px bg-border" aria-hidden="true" />
            )}
            {group.map((item) => {
              const Icon = item.icon;
              const active = item.isActive?.() ?? false;
              const disabled = item.disabled?.() ?? false;
              return (
                <button
                  key={item.label}
                  type="button"
                  title={item.label}
                  aria-label={item.label}
                  disabled={disabled}
                  onClick={item.action}
                  className={cn(
                    "inline-flex h-8 w-8 items-center justify-center rounded-md text-xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",
                    active
                      ? "bg-accent text-primary"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="p-6">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
