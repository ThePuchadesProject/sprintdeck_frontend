import AddMemberModal from "@/components/team/AddMemberModal";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function ProjectTeamView() {
  const navigate = useNavigate();
  const params = useParams();
  const projectId = params.projectId!;
  return (
    <>
      <h1 className="text-5xl font-black">Manage Team</h1>
      <p className="text-2xl font-light text-gray-500 mt-5">
        Manage the work team for this project
      </p>

      <nav className="my-5 flex gap-3">
        <button
          type="button"
          className="bg-lime-600 hover:bg-lime-700 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors"
          onClick={() => navigate(location.pathname + "?addMember=true")}
        >
          Add Collaborator
        </button>

        <Link
          to={`/projects/${projectId}`}
          className="bg-lime-300 hover:bg-lime-400 px-10 py-3 text-black text-xl font-bold cursor-pointer transition-colors"
        >
          Return to Project
        </Link>
      </nav>

      <AddMemberModal />
    </>
  );
}
