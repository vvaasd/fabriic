'use client';

import { ArrowLeft, Info, Plus, Keyboard } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import { useBuildNetworkStore } from '@/features/build-network';
import { LAYER_REGISTRY } from '@/entities/layer';
import { ROUTER_PATHS } from '@/shared/const';
import { cn } from '@/shared/lib/utils';
import {
  Button,
  Separator,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/shared/ui/kit';
import { LAYER_GROUPS } from './build-sidebar.const';
import type { BuildSidebarProps } from './build-sidebar.types';

export const BuildSidebar = ({}: BuildSidebarProps) => {
  const nodesCount = useBuildNetworkStore((s) => s.nodes.length);
  const moduleData = useBuildNetworkStore((s) => s.module);
  const addLayer = useBuildNetworkStore((s) => s.addLayer);

  const { id, title, description, practice } = moduleData;
  const { constraints } = practice;
  const { maxNodes, allowedLayers } = constraints;

  const currentNodesCount = nodesCount - 2;
  const isMaxNodesReached = currentNodesCount >= maxNodes;

  return (
    <>
      <SidebarHeader className="px-4 pt-5 pb-4">
        <div className="flex items-center gap-2">
          <span className="bg-primary text-primary-foreground flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold">
            {id}
          </span>
          <p className="text-muted-foreground text-xs font-medium tracking-wider uppercase">
            Модуль
          </p>
        </div>
        <h2 className="mt-2 text-base leading-snug font-semibold tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="text-muted-foreground text-xs leading-relaxed">
            {description}
          </p>
        )}
        <Separator className="mt-3" />
        <div className="flex items-center justify-between pt-1">
          <span className="text-muted-foreground text-xs">Макс. слоёв</span>
          <div className="text-xs font-semibold tabular-nums">
            <span
              className={cn('tabular-nums', {
                'text-destructive': isMaxNodesReached,
                'text-emerald-600': !isMaxNodesReached,
              })}>
              {currentNodesCount} / {maxNodes}
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {LAYER_GROUPS.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="text-[11px] tracking-wider uppercase">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent className="flex flex-col gap-1.5 px-2">
              {group.layers.map((variant) => {
                const isAllowed = allowedLayers.includes(variant);
                const layer = LAYER_REGISTRY[variant];

                return (
                  <Button
                    key={variant}
                    variant="outline"
                    size="sm"
                    disabled={!isAllowed}
                    className="h-9 justify-start gap-2"
                    onClick={() => {
                      if (isMaxNodesReached) {
                        toast.error('Максимальное количество слоёв достигнуто');
                        return;
                      }
                      addLayer(variant);
                    }}>
                    <Plus />
                    <span className="truncate">{layer.name}</span>
                  </Button>
                );
              })}
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {practice.hint && (
        <SidebarFooter className="p-4">
          <Button
            asChild
            variant="link"
            className="text-muted-foreground h-fit w-fit gap-1 px-0 text-xs">
            <Link
              href={ROUTER_PATHS.HOME + ROUTER_PATHS.MODULE(moduleData.slug)}>
              <ArrowLeft className="size-3" />
              Назад к теории
            </Link>
          </Button>
          <Separator className="mb-3" />
          <div className="flex gap-2">
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="text-muted-foreground hover:text-foreground flex h-6 items-center gap-2 text-xs transition-colors duration-200">
                    <Info className="text-primary h-4 w-4 shrink-0 transition-transform duration-200" />
                    <span>Подсказка</span>
                  </button>
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  className="max-w-[220px] text-xs leading-relaxed">
                  {practice.hint}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <Dialog>
              <DialogTrigger asChild>
                <button className="text-muted-foreground hover:text-foreground group flex h-6 items-center gap-2 text-xs transition-colors duration-200">
                  <Keyboard className="text-primary h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span>Управление</span>
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Горячие клавиши</DialogTitle>
                  <DialogDescription>
                    Управление холстом нейронной сети
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-3 py-2 text-sm">
                  <div className="flex items-center justify-between border-b pb-2">
                    <span className="text-foreground font-medium">
                      Удаление выделенного
                    </span>
                    <div className="flex gap-1.5">
                      <kbd className="bg-muted text-muted-foreground rounded border px-1.5 font-mono text-[11px] shadow-sm">
                        Delete
                      </kbd>
                      <kbd className="bg-muted text-muted-foreground rounded border px-1.5 font-mono text-[11px] shadow-sm">
                        Backspace
                      </kbd>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-b pb-2">
                    <span className="text-foreground font-medium">
                      Выделение области
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground text-[11px]">
                        Удерживать
                      </span>
                      <kbd className="bg-muted text-muted-foreground rounded border px-1.5 font-mono text-[11px] shadow-sm">
                        Shift
                      </kbd>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-b pb-2">
                    <span className="text-foreground font-medium">
                      Добавить выделение
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground text-[11px]">
                        Удерживать
                      </span>
                      <kbd className="bg-muted text-muted-foreground rounded border px-1.5 font-mono text-[11px] shadow-sm">
                        Ctrl / Cmd
                      </kbd>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-b pb-2">
                    <span className="text-foreground font-medium">
                      Приближение масштаба
                    </span>
                    <div className="flex items-center gap-2">
                      <kbd className="bg-muted text-muted-foreground rounded border px-1.5 font-mono text-[11px] shadow-sm">
                        Скролл
                      </kbd>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-foreground font-medium">
                      Панорамирование (Перемещение)
                    </span>
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground text-[11px]">
                          Удерживать
                        </span>
                        <kbd className="bg-muted text-muted-foreground rounded border px-1.5 font-mono text-[11px] shadow-sm">
                          Space
                        </kbd>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </SidebarFooter>
      )}
    </>
  );
};
