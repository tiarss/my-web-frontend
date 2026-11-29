"use client";

import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface ProjectLinkDraft {
  id: string;
  label: string;
  url: string;
}

const LINK_PRESETS = [
  "Website",
  "GitHub",
  "App Store",
  "Play Store",
  "Demo",
] as const;

interface ProjectLinksFieldProps {
  links: ProjectLinkDraft[];
  onChange: (next: ProjectLinkDraft[]) => void;
  maxLinks?: number;
}

function createDraft(label = "", url = ""): ProjectLinkDraft {
  return {
    id: crypto.randomUUID(),
    label,
    url,
  };
}

export function ProjectLinksField({
  links,
  onChange,
  maxLinks = 20,
}: ProjectLinksFieldProps) {
  const isAtLimit = links.length >= maxLinks;

  function handleAdd(presetLabel = "") {
    if (isAtLimit) return;
    onChange([...links, createDraft(presetLabel, "")]);
  }

  function handleFieldChange(
    id: string,
    field: "label" | "url",
    value: string
  ) {
    onChange(
      links.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }

  function handleMove(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= links.length) return;
    const next = [...links];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChange(next);
  }

  function handleRemove(id: string) {
    onChange(links.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <Label>Links Project (opsional)</Label>
          <p className="text-[11px] text-muted-foreground">
            Tambahkan tautan seperti Website, GitHub, App Store, atau Play
            Store.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isAtLimit}
          onClick={() => handleAdd()}
        >
          <Plus className="h-3.5 w-3.5" />
          Tambah Link
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] text-muted-foreground mr-1">Cepat:</span>
        {LINK_PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            disabled={isAtLimit}
            onClick={() => handleAdd(preset)}
            className="rounded-full border border-border bg-secondary/40 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            + {preset}
          </button>
        ))}
      </div>

      {links.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-secondary/20 px-4 py-5 text-center">
          <p className="text-xs text-muted-foreground">
            Belum ada link. Klik &ldquo;Tambah Link&rdquo; atau pilih preset di
            atas.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {links.map((item, index) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-xl border border-border bg-secondary/20 p-2.5"
            >
              <Input
                placeholder="Label (mis. Live App)"
                maxLength={60}
                value={item.label}
                onChange={(e) =>
                  handleFieldChange(item.id, "label", e.target.value)
                }
                className="sm:w-44 bg-card"
              />
              <Input
                type="url"
                placeholder="https://..."
                value={item.url}
                onChange={(e) =>
                  handleFieldChange(item.id, "url", e.target.value)
                }
                className="flex-1 bg-card"
              />
              <div className="flex items-center justify-end gap-1 shrink-0">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  title="Geser ke atas"
                  disabled={index === 0}
                  onClick={() => handleMove(index, -1)}
                >
                  <ChevronUp className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  title="Geser ke bawah"
                  disabled={index === links.length - 1}
                  onClick={() => handleMove(index, 1)}
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  title="Hapus link"
                  onClick={() => handleRemove(item.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
