import React from "react";
import { Link } from "wouter";
import { ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ToolPageShellProps {
  children: React.ReactNode;
  contentClassName?: string;
}

export function ToolPageShell({
  children,
  contentClassName,
}: ToolPageShellProps) {
  return (
    <div className="space-y-4">
      <div>
        <Link href="~/tools">
          <Button variant="outline" size="sm" className="gap-2">
            <ChevronLeft className="h-4 w-4" />
            Back to Tools
          </Button>
        </Link>
      </div>

      <div className={contentClassName}>{children}</div>
    </div>
  );
}
