"use client";

import { useState } from "react";
import { CalendarHeader } from "./CalendarHeader";
import { CalendarGrid } from "./CalendarGrid";
import { ScheduleFormModal, type ScheduleDraft } from "./ScheduleFormModal";
import { toDateKey } from "@/lib/calendar";
import type { ScheduleItem } from "@/types/schedule";

type ModalState =
  | { mode: "create"; date: string }
  | { mode: "edit"; schedule: ScheduleItem }
  | null;

function createSampleSchedules(): ScheduleItem[] {
  const todayKey = toDateKey(new Date());

  return [
    {
      id: "sample-1",
      title: "킥오프 미팅",
      date: todayKey,
      allDay: false,
      startTime: "10:00",
      endTime: "11:00",
      description: "프로젝트 일정관리 페이지 킥오프",
      color: "blue",
    },
    {
      id: "sample-2",
      title: "마일스톤 점검",
      date: todayKey,
      allDay: true,
      startTime: "",
      endTime: "",
      description: "",
      color: "green",
    },
  ];
}

export function ScheduleApp() {
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [schedules, setSchedules] = useState<ScheduleItem[]>(createSampleSchedules);
  const [modalState, setModalState] = useState<ModalState>(null);

  const goToPrevMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const handleSave = (schedule: ScheduleItem) => {
    setSchedules((prev) => {
      const exists = prev.some((item) => item.id === schedule.id);
      return exists
        ? prev.map((item) => (item.id === schedule.id ? schedule : item))
        : [...prev, schedule];
    });
    setModalState(null);
  };

  const handleDelete = (id: string) => {
    setSchedules((prev) => prev.filter((item) => item.id !== id));
    setModalState(null);
  };

  const initialValues: ScheduleDraft | null = modalState
    ? modalState.mode === "create"
      ? { date: modalState.date, allDay: false, color: "blue" }
      : { ...modalState.schedule }
    : null;

  return (
    <div className="flex flex-1 flex-col">
      <CalendarHeader
        currentDate={currentDate}
        onPrevMonth={goToPrevMonth}
        onNextMonth={goToNextMonth}
        onToday={goToToday}
        onAddClick={() => setModalState({ mode: "create", date: toDateKey(new Date()) })}
      />

      <CalendarGrid
        currentDate={currentDate}
        schedules={schedules}
        onDayClick={(date) => setModalState({ mode: "create", date })}
        onScheduleClick={(schedule) => setModalState({ mode: "edit", schedule })}
      />

      {modalState && initialValues && (
        <ScheduleFormModal
          mode={modalState.mode}
          initialValues={initialValues}
          onClose={() => setModalState(null)}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
