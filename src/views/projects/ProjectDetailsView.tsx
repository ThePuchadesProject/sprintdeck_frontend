import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getFullProject } from "@/api/ProjectAPI";
import AddTaskModal from "@/components/tasks/AddTaskModal";
import TaskList from "@/components/tasks/TaskList";
import EditTaskData from "@/components/tasks/EditTaskData";
import TaskModalDetails from "@/components/tasks/TaskModalDetails";
import { useAuth } from "@/hooks/useAuth";
import { isManager } from "@/utils/policies";
import { useEffect, useMemo } from "react";

export default function ProjectDetailsView() {
  const { data: user, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const params = useParams();
  const projectId = params.projectId!;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => getFullProject(projectId),
    retry: false,
  });

  const canEdit = useMemo(() => data?.manager === user?._id, [data, user]);

  useEffect(() => {
    if (data?.projectName) {
      document.title = `${data.projectName} - SprintDeck`;
    }
  }, [data?.projectName]);

  if (isLoading && authLoading) return "Loading...";
  if (isError) return <Navigate to="/404/" />;
  if (data && user)
    return (
      <>
        <h1 className="text-3xl sm:text-5xl font-black break-words">
          {data.projectName}
        </h1>
        <p className="text-lg sm:text-2xl font-light text-gray-500 mt-3 sm:mt-5 break-words">
          {data.description}
        </p>

        {isManager(data.manager, user._id) && (
          <nav className="my-5 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              className="bg-teal-500 hover:bg-teal-600 px-6 sm:px-10 py-3 text-white text-base sm:text-xl font-bold cursor-pointer transition-colors text-center"
              onClick={() => navigate(location.pathname + "?newTask=true")}
            >
              Add Task
            </button>

            <Link
              to={"team"}
              className="bg-teal-800 hover:bg-teal-900 px-6 sm:px-10 py-3 text-white text-base sm:text-xl font-bold cursor-pointer transition-colors text-center"
            >
              Collaborators
            </Link>
          </nav>
        )}

        <TaskList tasks={data.tasks} canEdit={canEdit} />

        <AddTaskModal />
        <EditTaskData />
        <TaskModalDetails />
      </>
    );
}
