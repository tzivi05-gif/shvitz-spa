import { staffOpsUrl } from "@/data/staff";

/** Small footer link to the staff operations site. */
export default function StaffLoginLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={staffOpsUrl}
      className={`text-[0.68rem] text-slate-500 hover-text-accent ${className}`.trim()}
    >
      Staff login
    </a>
  );
}
