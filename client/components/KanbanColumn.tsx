"use client";

import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import KanbanCard from "./KanbanCard";

interface Column {
  id: string;
  title: string;
}

interface KanbanColumnProps {
  column: Column;
  issues: any[];
  onIssueClick: (issue: any) => void;
}

const KanbanColumn = ({ column, issues = [], onIssueClick }: KanbanColumnProps) => {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  // Ensure issueIds defaults to an empty array and never becomes undefined
  const safeIssues = Array.isArray(issues) ? issues : [];
  const issueIds = safeIssues.map((issue) => issue.id).filter(Boolean);

  return (
    <div
      ref={setNodeRef}
      className="flex flex-col w-72 bg-[#F4F5F7] rounded-md p-3 min-h-[500px] border border-transparent select-none"
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="text-xs font-semibold tracking-wide text-[#5E6C84] uppercase">
          {column.title}{" "}
          <span className="ml-1 text-sm font-normal text-[#6B778C]">
            ({safeIssues.length})
          </span>
        </h3>
      </div>

{/* Task List / Sortable Container */}
<SortableContext items={issueIds} strategy={verticalListSortingStrategy}>
  <div className="flex flex-col gap-2 flex-1 overflow-y-auto min-h-[150px]">
    {safeIssues.map((issue) => {
      // ✅ Guard check to prevent mapping broken array elements
      if (!issue || !issue.id) return null;

      return (
        <div 
          key={`issue-card-wrapper-${issue.id}`} /* ✅ FIXED: Wrapped explicitly as a unique primitive string key */
          onClick={() => onIssueClick(issue)}
        >
          <KanbanCard id={issue.id} issue={issue} />
        </div>
      );
    })}

    {safeIssues.length === 0 && (
      <div className="flex items-center justify-center h-16 border-2 border-dashed border-[#DFE1E6] rounded-md text-xs text-[#6B778C]">
        Drop issues here
      </div>
    )}
  </div>
</SortableContext>
    </div>
  );
};

export default KanbanColumn;