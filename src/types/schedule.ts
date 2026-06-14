export const SCHEDULE_COLORS = [
  {
    value: "blue",
    label: "파랑",
    dot: "bg-blue-500",
    chip: "bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300",
  },
  {
    value: "red",
    label: "빨강",
    dot: "bg-red-500",
    chip: "bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-300",
  },
  {
    value: "orange",
    label: "주황",
    dot: "bg-orange-500",
    chip: "bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300",
  },
  {
    value: "green",
    label: "초록",
    dot: "bg-green-500",
    chip: "bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-300",
  },
  {
    value: "purple",
    label: "보라",
    dot: "bg-purple-500",
    chip: "bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-300",
  },
  {
    value: "gray",
    label: "회색",
    dot: "bg-gray-400",
    chip: "bg-gray-100 text-gray-800 dark:bg-gray-500/20 dark:text-gray-300",
  },
] as const;

export type ScheduleColor = (typeof SCHEDULE_COLORS)[number]["value"];

export interface ScheduleItem {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  allDay: boolean;
  startTime: string; // HH:mm, allDay가 true면 빈 문자열
  endTime: string; // HH:mm, allDay가 true면 빈 문자열
  description: string;
  color: ScheduleColor;
}

export function getColorConfig(color: ScheduleColor) {
  return SCHEDULE_COLORS.find((option) => option.value === color) ?? SCHEDULE_COLORS[0];
}
