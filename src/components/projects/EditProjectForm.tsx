import { Link, useNavigate } from "react-router-dom";
import ProjectForm from "./ProjectForm";
import type { Project, ProjectFormData } from "@/types/index";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProject } from "@/api/ProjectAPI";
import { toast } from "react-toastify";

type EditProjectFormProps = {
  data: ProjectFormData;
  projectId: Project["_id"];
};
export default function EditProjectForm({
  data,
  projectId,
}: EditProjectFormProps) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      projectName: data.projectName,
      clientName: data.clientName,
      description: data.description,
    },
  });

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: updateProject,
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["editProject", projectId] });
      toast.success(data);
      navigate("/");
    },
  });

  const handleForm = (formData: ProjectFormData) => {
    const data = {
      formData,
      projectId,
    };
    mutate(data);
  };

  return (
    <>
      <h1 className="text-3xl sm:text-5xl font-black">Edit project</h1>
      <p className="text-lg sm:text-2xl font-light text-gray-500 mt-3 sm:mt-5">
        Fill out the following form to edit a project
      </p>

      <nav className="my-5">
        <Link
          className="inline-block bg-emerald-500 hover:bg-emerald-600 px-6 sm:px-10 py-3 text-white text-base sm:text-xl font-bold cursor-pointer transition-colors"
          to="/"
        >
          Return to Projects
        </Link>
      </nav>

      <div className="max-w-3xl mx-auto">
        <form
          className="mt-6 sm:mt-10 bg-white shadow-lg p-6 sm:p-10 rounded-lg"
          onSubmit={handleSubmit(handleForm)}
          noValidate
        >
          <ProjectForm register={register} errors={errors} />
          <input
            type="submit"
            value="Save Changes"
            className=" bg-emerald-900 hover:bg-emerald-950 w-full p-3 text-white uppercase font-bold cursor-pointer transition-colors"
          />
        </form>
      </div>
    </>
  );
}
