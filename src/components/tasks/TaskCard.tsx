import { Fragment } from "react/jsx-runtime";
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from "@headlessui/react";
import { EllipsisVerticalIcon } from "@heroicons/react/20/solid";
import { useNavigate, useParams } from "react-router-dom";
import type { TaskProject } from "@/types/index";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "@/api/TaskAPI";
import { toast } from "react-toastify";
import { useDraggable } from "@dnd-kit/core";

type TaskCardProps = {
  task: TaskProject;
  canEdit: boolean;
};

export default function TaskCard({ task, canEdit }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task._id,
  });

  const navigate = useNavigate();
  const params = useParams();
  const projectId = params.projectId!;
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: deleteTask,
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["project", projectId] });
      toast.success(data);
    },
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <li
      className="p-4 xl:p-3.5 2xl:p-4 bg-white border border-slate-200 rounded-lg shadow-sm hover:border-slate-300 hover:shadow-md transition-all flex justify-between items-start gap-2.5 cursor-grab active:cursor-grabbing"
      {...listeners}
      {...attributes}
      ref={setNodeRef}
      style={style}
    >
      <div className="min-w-0 flex-1 flex flex-col gap-y-2 sm:gap-y-4">
        <button
          type="button"
          className="text-lg sm:text-xl font-bold text-slate-600 text-left break-words cursor-pointer hover:underline"
          onClick={() => navigate(location.pathname + `?viewTask=${task._id}`)}
        >
          {task.name}
        </button>
        <p className="text-sm sm:text-base text-slate-500 break-words">
          {task.description}
        </p>
      </div>
      <div
        className="flex shrink-0 gap-x-6"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <Menu as="div" className="relative flex-none">
          <MenuButton className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900 cursor-pointer">
            <span className="sr-only">options</span>
            <EllipsisVerticalIcon
              className="h-7 w-7 sm:h-8 sm:w-8"
              aria-hidden="true"
            />
          </MenuButton>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <MenuItems className="absolute right-0 z-10 mt-2 w-48 sm:w-56 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
              <MenuItem>
                <button
                  type="button"
                  className="block w-full text-left px-3 py-1.5 text-sm leading-6 text-gray-900 hover:bg-gray-50 cursor-pointer"
                  onClick={() =>
                    navigate(location.pathname + `?viewTask=${task._id}`)
                  }
                >
                  View Task
                </button>
              </MenuItem>

              {canEdit && (
                <>
                  <MenuItem>
                    <button
                      type="button"
                      className="block w-full text-left px-3 py-1.5 text-sm leading-6 text-gray-900 hover:bg-gray-50 cursor-pointer"
                      onClick={() =>
                        navigate(location.pathname + `?editTask=${task._id}`)
                      }
                    >
                      Edit Task
                    </button>
                  </MenuItem>

                  <MenuItem>
                    <button
                      type="button"
                      className="block w-full text-left px-3 py-1.5 text-sm leading-6 text-red-500 hover:bg-gray-50 cursor-pointer"
                      onClick={() => mutate({ projectId, taskId: task._id })}
                    >
                      Delete Task
                    </button>
                  </MenuItem>
                </>
              )}
            </MenuItems>
          </Transition>
        </Menu>
      </div>
    </li>
  );
}
