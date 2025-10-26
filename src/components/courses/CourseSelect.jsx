import React from "react";
import { Listbox } from "@headlessui/react";
import { ChevronDown } from "lucide-react";

export default function CourseSelect({ myCourses, selectedCourse, setSelectedCourse }) {
  const selected = myCourses.find(c => c.id === selectedCourse) || null;

  return (
    <Listbox value={selectedCourse} onChange={setSelectedCourse}>
      <div className="relative w-64">
        <Listbox.Button className="w-full border rounded-md px-3 py-2 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-blue-500">
          <span>{selected ? selected.title : "Select a course"}</span>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </Listbox.Button>
        <Listbox.Options className="absolute mt-1 w-full bg-white shadow-lg rounded-md max-h-60 overflow-auto z-50">
          {myCourses.map(course => (
            <Listbox.Option
              key={course.id}
              value={course.id}
              className={({ active, selected }) =>
                `cursor-pointer px-3 py-2 ${active ? "bg-blue-100" : ""} ${selected ? "font-bold text-blue-600" : ""}`
              }
            >
              {course.title}
            </Listbox.Option>
          ))}
        </Listbox.Options>
      </div>
    </Listbox>
  );
}
