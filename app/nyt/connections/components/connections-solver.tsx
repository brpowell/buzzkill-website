"use client";

import { ConnectionsGameData } from "@/lib/types";
import { useState } from "react";

export interface ConnectionsSolverProps {
  data: ConnectionsGameData;
}

interface RevealState {
  [name: string]: {
    group: boolean;
    members: boolean;
  };
}

export default function ConnectionsSolver({ data }: ConnectionsSolverProps) {
  const groups = data.categories.map((category) => ({
    name: category.title,
    members: category.cards.map((card) => card.content),
  }));

  const [revealState, setRevealState] = useState<RevealState>(
    groups.reduce((acc, group) => {
      acc[group.name] = {
        group: false,
        members: false,
      };
      return acc;
    }, {} as RevealState)
  );

  const handleGroupClick = (groupName: string) => {
    if (!revealState[groupName].group) {
      setRevealState({
        ...revealState,
        [groupName]: {
          group: true,
          members: false,
        },
      });
      return;
    }
    if (!revealState[groupName].members) {
      setRevealState({
        ...revealState,
        [groupName]: {
          group: true,
          members: true,
        },
      });
      return;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Connections Solver
        </h2>
        <p className="text-gray-600">
          Click a group to reveal the group name. Click again to reveal the
          words.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {groups.map((group) => (
          <button
            key={group.name}
            className="px-6 py-4 bg-slate-200 hover:bg-slate-300 rounded-lg transition-colors duration-200 text-left"
            onClick={() => handleGroupClick(group.name)}
          >
            <h3 className="text-lg font-bold mb-3 text-gray-800">
              {revealState[group.name].group ? group.name : "Reveal group"}
            </h3>

            {revealState[group.name].group &&
              !revealState[group.name].members && (
                <h3 className="text-lg font-bold mb-3 text-gray-600">
                  Click to reveal members
                </h3>
              )}

            {revealState[group.name].members && (
              <div className="grid grid-cols-2 gap-2">
                {group.members.map((member) => (
                  <div
                    key={member}
                    className="bg-white px-3 py-2 rounded border text-center font-medium text-gray-800"
                  >
                    {member}
                  </div>
                ))}
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-800 mb-2">How to use:</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Click on any group button to reveal the category name</li>
          <li>• Click again to see the words that belong to that category</li>
          <li>• Use this tool to check your answers or get hints</li>
        </ul>
      </div>
    </div>
  );
}
