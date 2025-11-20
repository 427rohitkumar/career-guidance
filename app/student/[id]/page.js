import ActionAreaCard from "@/components/ActionAreaCard";
import report from "@/app/data/report.json";

export default async  function StudentPage({ params }) {
  const { id } = await params;
   const student = report[id];         
  return (
    <div className="w-full px-4 lg:px-32 py-8">
       <ActionAreaCard student={student} />
    </div>
  );
}
