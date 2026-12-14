import { useDroppable } from "@dnd-kit/core";

type DropTaskProps = {
  status: string;
};

export default function DropTask({ status }: DropTaskProps) {
  const { isOver, setNodeRef } = useDroppable({ id: status });

  const style = {
    opacity: isOver ? 0.4 : undefined,
  };

  return (
    <div
      style={style}
      ref={setNodeRef}
      className="text-xs font-semibold uppercase p-2.5 border border-dashed border-slate-400 bg-white/60 rounded-lg mt-3 grid place-content-center text-slate-500"
    >
      Drop task here
    </div>
  );
}
