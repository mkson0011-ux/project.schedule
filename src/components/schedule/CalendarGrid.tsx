"use client";

import { getMonthMatrix, isSameDay, toDateKey, WEEKDAY_LABELS } from "@/lib/calendar";
import { getColorConfig, type ScheduleItem } from "@/types/schedule";

interface CalendarGridProps {
  currentDate: Date;
  schedules: ScheduleItem[];
  onDayClick: (dateKey: string) => void;
  onScheduleClick: (schedule: ScheduleItem) => void;
}

const MAX_VISIBLE = 3;

export function CalendarGrid({
  currentDate,
  schedules,
  onDayClick,
  onScheduleClick,
}: CalendarGridProps) {
  const weeks = getMonthMatrix(currentDate.getFullYear(), currentDate.getMonth());
  const today = new Date();

  const schedulesByDate = new Map<string, ScheduleItem[]>();
  for (const schedule of schedules) {
    const list = schedulesByDate.get(schedule.date) ?? [];
    list.push(schedule);
    schedulesByDate.set(schedule.date, list);
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="grid grid-cols-7 border-b border-zinc-200 text-center text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="py-2">
            {label}
          </div>
        ))}
      </div>

      <div className="grid flex-1 grid-cols-7 grid-rows-6">
        {weeks.flat().map((date) => {
          const dateKey = toDateKey(date);
          const daySchedules = schedulesByDate.get(dateKey) ?? [];
          const isCurrentMonth = date.getMonth() === currentDate.getMonth();
          const isToday = isSameDay(date, today);
          const visible = daySchedules.slice(0, MAX_VISIBLE);
          const hiddenCount = daySchedules.length - visible.length;

          return (
            <div
              key={dateKey}
              onClick={() => onDayClick(dateKey)}
              className={`flex min-h-24 cursor-pointer flex-col gap-1 border-b border-r border-zinc-200 p-1.5 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900 ${
                isCurrentMonth
                  ? "bg-white dark:bg-black"
                  : "bg-zinc-50 text-zinc-400 dark:bg-zinc-950 dark:text-zinc-600"
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-sm ${
                  isToday
                    ? "bg-blue-600 font-semibold text-white"
                    : "text-zinc-700 dark:text-zinc-300"
                }`}
              >
                {date.getDate()}
              </span>

              <div className="flex flex-col gap-1">
                {visible.map((schedule) => {
                  const colorConfig = getColorConfig(schedule.color);
                  return (
                    <button
                      key={schedule.id}
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onScheduleClick(schedule);
                      }}
                      className={`truncate rounded px-1.5 py-0.5 text-left text-xs font-medium ${colorConfig.chip}`}
                    >
                      {!schedule.allDay && `${schedule.startTime} `}
                      {schedule.title}
                    </button>
                  );
                })}
                {hiddenCount > 0 && (
                  <span className="px-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                    +{hiddenCount}개 더보기
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
