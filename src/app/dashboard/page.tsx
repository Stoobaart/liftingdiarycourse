"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const MOCK_WORKOUTS = [
  {
    id: 1,
    date: new Date(2026, 2, 16),
    name: "Push Day",
    exercises: ["Bench Press", "Overhead Press", "Tricep Dips"],
  },
  {
    id: 2,
    date: new Date(2026, 2, 15),
    name: "Pull Day",
    exercises: ["Deadlift", "Barbell Row", "Pull-ups"],
  },
  {
    id: 3,
    date: new Date(2026, 2, 13),
    name: "Leg Day",
    exercises: ["Squat", "Leg Press", "Romanian Deadlift"],
  },
];

export default function DashboardPage() {
  const [date, setDate] = useState<Date>(new Date());

  const workoutsForDate = MOCK_WORKOUTS.filter(
    (w) => format(w.date, "do MMM yyyy") === format(date, "do MMM yyyy")
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="mb-8">
        <p className="text-sm text-muted-foreground mb-2">Selected date</p>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-56 justify-start gap-2">
              <CalendarIcon className="h-4 w-4" />
              {format(date, "do MMM yyyy")}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(d) => d && setDate(d)}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">
          Workouts on {format(date, "do MMM yyyy")}
        </h2>

        {workoutsForDate.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No workouts logged for this date.
          </p>
        ) : (
          <ul className="space-y-3">
            {workoutsForDate.map((workout) => (
              <li
                key={workout.id}
                className="rounded-lg border p-4"
              >
                <p className="font-medium">{workout.name}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {workout.exercises.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
