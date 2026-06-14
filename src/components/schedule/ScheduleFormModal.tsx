"use client";

import { useState, type FormEvent } from "react";
import { SCHEDULE_COLORS, type ScheduleColor, type ScheduleItem } from "@/types/schedule";

export type ScheduleDraft = Partial<Omit<ScheduleItem, "date">> & { date: string };

interface ScheduleFormModalProps {
  mode: "create" | "edit";
  initialValues: ScheduleDraft;
  onClose: () => void;
  onSave: (schedule: ScheduleItem) => void;
  onDelete?: (id: string) => void;
}

export function ScheduleFormModal({
  mode,
  initialValues,
  onClose,
  onSave,
  onDelete,
}: ScheduleFormModalProps) {
  const [title, setTitle] = useState(initialValues.title ?? "");
  const [date, setDate] = useState(initialValues.date);
  const [allDay, setAllDay] = useState(initialValues.allDay ?? false);
  const [startTime, setStartTime] = useState(initialValues.startTime || "09:00");
  const [endTime, setEndTime] = useState(initialValues.endTime || "10:00");
  const [description, setDescription] = useState(initialValues.description ?? "");
  const [color, setColor] = useState<ScheduleColor>(initialValues.color ?? "blue");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;

    onSave({
      id: initialValues.id ?? crypto.randomUUID(),
      title: title.trim(),
      date,
      allDay,
      startTime: allDay ? "" : startTime,
      endTime: allDay ? "" : endTime,
      description: description.trim(),
      color,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl dark:bg-zinc-900"
        onClick={(event) => event.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="제목 추가"
            autoFocus
            className="border-b border-zinc-300 pb-2 text-lg font-medium text-zinc-900 outline-none focus:border-blue-500 dark:border-zinc-700 dark:text-zinc-50"
          />

          <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={allDay}
              onChange={(event) => setAllDay(event.target.checked)}
              className="h-4 w-4 rounded border-zinc-300"
            />
            하루 종일
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="flex flex-1 flex-col gap-1 text-sm text-zinc-600 dark:text-zinc-300">
              날짜
              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
                className="rounded-md border border-zinc-300 px-2 py-1.5 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
              />
            </label>

            {!allDay && (
              <>
                <label className="flex flex-1 flex-col gap-1 text-sm text-zinc-600 dark:text-zinc-300">
                  시작 시간
                  <input
                    type="time"
                    value={startTime}
                    onChange={(event) => setStartTime(event.target.value)}
                    className="rounded-md border border-zinc-300 px-2 py-1.5 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
                  />
                </label>
                <label className="flex flex-1 flex-col gap-1 text-sm text-zinc-600 dark:text-zinc-300">
                  종료 시간
                  <input
                    type="time"
                    value={endTime}
                    onChange={(event) => setEndTime(event.target.value)}
                    className="rounded-md border border-zinc-300 px-2 py-1.5 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
                  />
                </label>
              </>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm text-zinc-600 dark:text-zinc-300">색상</span>
            <div className="flex gap-2">
              {SCHEDULE_COLORS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-label={option.label}
                  onClick={() => setColor(option.value)}
                  className={`h-7 w-7 rounded-full ${option.dot} ${
                    color === option.value
                      ? "ring-2 ring-zinc-900 ring-offset-2 dark:ring-zinc-100"
                      : ""
                  }`}
                />
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-1 text-sm text-zinc-600 dark:text-zinc-300">
            설명
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
              placeholder="설명 추가"
              className="rounded-md border border-zinc-300 px-2 py-1.5 text-sm text-zinc-900 outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </label>

          <div className="flex items-center justify-between pt-2">
            {mode === "edit" && onDelete && initialValues.id ? (
              <button
                type="button"
                onClick={() => onDelete(initialValues.id!)}
                className="text-sm font-medium text-red-600 hover:underline"
              >
                삭제
              </button>
            ) : (
              <span />
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                취소
              </button>
              <button
                type="submit"
                className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                저장
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
