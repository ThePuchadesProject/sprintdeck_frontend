import { deleteNote } from "@/api/NoteAPI";
import { useAuth } from "@/hooks/useAuth";
import type { Note } from "@/types/index";
import { formatDate } from "@/utils/utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import { useLocation, useParams } from "react-router-dom";
import { toast } from "react-toastify";

type NoteDetailProps = {
  note: Note;
};

export default function NoteDetail({ note }: NoteDetailProps) {
  const { data, isLoading } = useAuth();
  const canDelete = useMemo(() => data?._id === note.createdBy._id, [data]);
  const params = useParams();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const queryClient = useQueryClient();

  const projectId = params.projectId!;
  const taskId = queryParams.get("viewTask")!;

  const { mutate } = useMutation({
    mutationFn: deleteNote,
    onError: (error) => toast.error(error.message),
    onSuccess: (data) => {
      toast.success(data);
      queryClient.invalidateQueries({ queryKey: ["task", taskId] });
    },
  });
  if (isLoading) return "Loading...";

  if (data)
    return (
      <div className="p-3 flex justify-between items-start sm:items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm sm:text-base break-words">
            {note.content} by:{" "}
            <span className="font-bold">{note.createdBy.name}</span>
          </p>
          <p className="text-xs text-slate-500">{formatDate(note.createdAt)}</p>
        </div>

        {canDelete && (
          <button
            type="button"
            className="shrink-0 bg-red-400 hover:bg-red-500 p-2 text-xs text-white font-bold cursor-pointer transition-colors"
            onClick={() => mutate({ projectId, taskId, noteId: note._id })}
          >
            Remove
          </button>
        )}
      </div>
    );
}
