import { Fragment } from "react";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import {
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTaskById, updateStatus } from "@/api/TaskAPI";
import { toast } from "react-toastify";
import { formatDate } from "@/utils/utils";
import { statusTranslations } from "@/locales/en";
import type { TaskStatus } from "@/types/index";
import NotesPanel from "../notes/NotesPanel";

export default function TaskModalDetails() {
  const params = useParams();
  const projectId = params.projectId!;
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const taskId = queryParams.get("viewTask")!;
  const show = taskId ? true : false;

  const { data, isError, error } = useQuery({
    queryKey: ["task", taskId],
    queryFn: () => getTaskById({ projectId, taskId }),
    enabled: !!taskId,
    retry: false,
  });

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: updateStatus,
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: (data) => {
      toast.success(data);
      queryClient.invalidateQueries({ queryKey: ["project", projectId] });
      queryClient.invalidateQueries({ queryKey: ["task", taskId] });
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const status = e.target.value as TaskStatus;
    const data = { projectId, taskId, status };
    mutate(data);
  };

  if (isError) {
    toast.error(error.message, { toastId: "error" });
    return <Navigate to={`/projects/${projectId}`} />;
  }

  if (data)
    return (
      <>
        <Transition appear show={show} as={Fragment}>
          <Dialog
            as="div"
            className="relative z-10"
            onClose={() => navigate(location.pathname, { replace: true })}
          >
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0 bg-black/60" />
            </TransitionChild>

            <div className="fixed inset-0 overflow-y-auto">
              <div className="flex min-h-full items-center justify-center p-4 text-center">
                <TransitionChild
                  as={Fragment}
                  enter="ease-out duration-300"
                  enterFrom="opacity-0 scale-95"
                  enterTo="opacity-100 scale-100"
                  leave="ease-in duration-200"
                  leaveFrom="opacity-100 scale-100"
                  leaveTo="opacity-0 scale-95"
                >
                  <DialogPanel className="relative w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all p-6 sm:p-10 lg:p-16">
                    <button
                      type="button"
                      aria-label="Close modal"
                      onClick={() =>
                        navigate(location.pathname, { replace: true })
                      }
                      className="absolute right-4 top-4 sm:right-6 sm:top-6 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer transition-colors"
                    >
                      <span className="text-xl leading-none font-bold">×</span>
                    </button>

                    <p className="text-xs sm:text-sm text-slate-400 pr-8">
                      Added on: {formatDate(data.createdAt)}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 pr-8">
                      Last update: {formatDate(data.updatedAt)}
                    </p>
                    <DialogTitle
                      as="h3"
                      className="font-black text-2xl sm:text-4xl text-slate-600 my-4 sm:my-5 break-words"
                    >
                      {data.name}
                    </DialogTitle>
                    <p className="text-base sm:text-lg text-slate-500 mb-2 break-words">
                      Description: {data.description}
                    </p>

                    <div className="space-y-4">
                      {data.updatedBy.length ? (
                        <>
                          <p className="font-bold text-xl sm:text-2xl text-slate-600 my-4 sm:my-5">
                            Status history
                          </p>

                          <ul className="relative border-l-2 border-slate-300">
                            {data.updatedBy.map((activityLog, index) => (
                              <li key={activityLog._id} className="mb-6 ml-6">
                                <div className="absolute -left-3 w-6 h-6 bg-slate-500 rounded-full border-4 border-white flex items-center justify-center">
                                  <span className="text-xs text-white">
                                    {index + 1}
                                  </span>
                                </div>
                                <div className="text-sm">
                                  <span className="font-bold text-slate-600">
                                    {statusTranslations[activityLog.status]}
                                  </span>{" "}
                                  <span className="text-slate-500">by:</span>{" "}
                                  <span className="text-slate-700">
                                    {activityLog.user.name}
                                  </span>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : null}
                    </div>

                    <div className="my-5 space-y-3">
                      <label className="font-bold">Current Status:</label>

                      <select
                        name=""
                        id=""
                        className="w-full p-3 bg-white border border-gray-300 rounded-md"
                        value={data.status}
                        onChange={handleChange}
                      >
                        {Object.entries(statusTranslations).map(
                          ([key, value]) => (
                            <option key={key} value={key}>
                              {value}
                            </option>
                          ),
                        )}
                      </select>
                    </div>

                    <NotesPanel notes={data.notes} />
                  </DialogPanel>
                </TransitionChild>
              </div>
            </div>
          </Dialog>
        </Transition>
      </>
    );
}
