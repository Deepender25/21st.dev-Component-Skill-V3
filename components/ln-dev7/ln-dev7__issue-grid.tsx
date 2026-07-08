// component.tsx
'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useDrag, useDrop, useDragLayer } from 'react-dnd';
import { getEmptyImage } from 'react-dnd-html5-backend';
import { format } from 'date-fns';
import {
   Avatar,
   AvatarFallback,
   AvatarImage,
} from '@/components/ui/avatar';
import ContextMenu, {
   ContextMenuContent,
   ContextMenuItem,
   ContextMenuTrigger,
} from '@/components/ui/indevui-context-menu';
import {
   UserCircle,
   Pencil,
   Copy,
   Trash2,
   LucideIcon,
   Signal,
   Circle,
   Component,
} from 'lucide-react';

export interface User {
   name: string;
   avatarUrl: string;
}

export interface Label {
   name: string;
   color: string;
}

export interface Project {
   name: string;
   icon: LucideIcon;
}

export interface Issue {
   id: string;
   identifier: string;
   title: string;
   status: { icon: LucideIcon };
   priority: { icon: LucideIcon };
   labels: Label[];
   project?: Project;
   assignee: User | null;
   createdAt: string;
}

export const IssueDragType = 'ISSUE';

const IssueCardContent: React.FC<{ issue: Issue }> = ({ issue }) => {
   const PriorityIcon = issue.priority.icon;
   const StatusIcon = issue.status.icon;

   return (
      <>
         <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
               <PriorityIcon className="size-4 text-muted-foreground" />
               <span className="text-xs font-medium text-muted-foreground">{issue.identifier}</span>
            </div>
            <StatusIcon className="size-4 text-muted-foreground" />
         </div>
         <h3 className="mb-3 line-clamp-2 text-sm font-semibold">{issue.title}</h3>
         <div className="mb-3 flex min-h-[1.5rem] flex-wrap gap-1.5">
            {issue.labels.map((label) => (
               <div
                  key={label.name}
                  className="flex items-center gap-1.5 rounded-full border bg-background px-2 py-0.5 text-xs text-muted-foreground"
               >
                  <span
                     className="size-1.5 rounded-full"
                     style={{ backgroundColor: label.color }}
                  ></span>
                  {label.name}
               </div>
            ))}
            {issue.project && (
               <div className="flex items-center gap-1.5 rounded-full border bg-background px-2 py-0.5 text-xs text-muted-foreground">
                  <issue.project.icon className="size-3" />
                  {issue.project.name}
               </div>
            )}
         </div>
         <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-muted-foreground">
               {format(new Date(issue.createdAt), 'MMM dd')}
            </span>
            {issue.assignee ? (
               <Avatar className="size-6">
                  <AvatarImage src={issue.assignee.avatarUrl} alt={issue.assignee.name} />
                  <AvatarFallback>{issue.assignee.name.charAt(0)}</AvatarFallback>
               </Avatar>
            ) : (
               <UserCircle className="size-6 text-muted-foreground" />
            )}
         </div>
      </>
   );
};

const IssueDragPreview: React.FC<{ issue: Issue }> = ({ issue }) => {
   return (
      <div className="overflow-hidden rounded-md border border-border/50 bg-background p-3">
         <IssueCardContent issue={issue} />
      </div>
   );
};

export function CustomDragLayer() {
   const { itemType, isDragging, item, currentOffset } = useDragLayer((monitor) => ({
      item: monitor.getItem() as Issue,
      itemType: monitor.getItemType(),
      currentOffset: monitor.getSourceClientOffset(),
      isDragging: monitor.isDragging(),
   }));

   if (!isDragging || itemType !== IssueDragType || !currentOffset) {
      return null;
   }

   return (
      <div
         className="pointer-events-none fixed left-0 top-0 z-50"
         style={{
            transform: `translate(${currentOffset.x}px, ${currentOffset.y}px)`,
            width: '320px',
         }}
      >
         <IssueDragPreview issue={item} />
      </div>
   );
}

interface IssueGridProps extends React.HTMLAttributes<HTMLDivElement> {
   issue: Issue;
}

const IssueGrid = React.forwardRef<HTMLDivElement, IssueGridProps>(
   ({ issue, className, ...props }, ref) => {
      const [{ isDragging }, drag, preview] = useDrag(() => ({
         type: IssueDragType,
         item: issue,
         collect: (monitor) => ({
            isDragging: !!monitor.isDragging(),
         }),
      }));

      React.useEffect(() => {
         preview(getEmptyImage(), { captureDraggingState: true });
      }, [preview]);

      const [, drop] = useDrop(() => ({ accept: IssueDragType }));

      return (
         <ContextMenu>
            <ContextMenuTrigger asChild>
               <motion.div
                  ref={drag(drop(ref))}
                  className={cn(
                     'w-full cursor-default rounded-md border border-border/50 bg-background p-3 shadow-xs',
                     className
                  )}
                  layoutId={`issue-grid-${issue.id}`}
                  style={{
                     opacity: isDragging ? 0.5 : 1,
                     cursor: isDragging ? 'grabbing' : 'grab',
                  }}
                  {...props}
               >
                  <IssueCardContent issue={issue} />
               </motion.div>
            </ContextMenuTrigger>
            <ContextMenuContent>
               <ContextMenuItem>
                  <Pencil className="mr-2 size-4" /> Rename
               </ContextMenuItem>
               <ContextMenuItem>
                  <Copy className="mr-2 size-4" /> Duplicate
               </ContextMenuItem>
               <ContextMenuItem variant="destructive">
                  <Trash2 className="mr-2 size-4" /> Delete
               </ContextMenuItem>
            </ContextMenuContent>
         </ContextMenu>
      );
   }
);
IssueGrid.displayName = 'IssueGrid';

export default IssueGrid;