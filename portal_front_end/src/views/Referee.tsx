import { useEffect, useState } from "react";
import { useUser } from "../hooks/useUser";
import { viewAllproposals, Proposals } from "@/apis/referee.api";
import RefereeSidepanel from "@/components/ui/RefereeSidepanel";

const Referee = () => {
  const { user } = useUser();

  const [proposalData, setProposalData] = useState<Proposals[] | null>([]);
  const [selectedScreen] = useState("Proposals");

  useEffect(() => {
    const fetchProposalData = async () => {
      try {
        const proposals = await viewAllproposals();
        setProposalData(proposals);
      } catch (error) {
        console.error("Error fetching themes:", error);
      }
    };

    fetchProposalData();
  }, [selectedScreen]);

  return (
    <div className="bg-background h-screen grid lg:grid-cols-[25%_auto]">
      <RefereeSidepanel refereeName={user?.name || "Referee"} refereeId={user?.id || 0} />
      <div className="flex flex-col py-20 pl-6">
        <h2 className="text-2xl font-bold text-[#003366] mb-4 text-left pl-4">
          {selectedScreen === "Proposals" ? "Proposals" : "Reports"}
        </h2>
        <p className="text-blue-900 mb-3 text-left pl-2">
          {selectedScreen === "Proposals"
            ? "Select proposal to review its content and send its comments"
            : "Select report to view its content"}
        </p>

        <div className="bg-[#CEE0F3] w-full max-w-4xl overflow-x-auto p-4 rounded-xl">
          <table className="table-auto w-full border-collapse text-black">
            <thead>
              {selectedScreen === "Proposals" ? (
                <tr className="text-[#003366]">
                  <th className="border-b-2 py-2 px-4 text-left">ID</th>
                  <th className="border-b-2 py-2 px-4 text-left">Theme Name</th>
                  <th className="border-b-2 py-2 px-4 text-left">Title</th>
                  <th className="border-b-2 py-2 px-4 text-right pr-9"></th>
                </tr>
              ) : (
                <tr className="text-[#003366]">
                  <th className="border-b-2 py-2 px-4 text-left">ID</th>
                  <th className="border-b-2 py-2 px-4 text-left">Reports</th>
                  <th className="border-b-2 py-2 px-4 text-left">Title</th>
                  <th className="border-b-2 py-2 px-4 text-right pr-9"></th>
                </tr>
              )}
            </thead>
            <tbody>
              {proposalData?.map((item) => (
                <tr key={item.submissionId} className="hover:bg-[#D1E8F7]">
                  <td className="border-b py-3 px-4 text-black">{item.submissionId}</td>
                  <td className="border-b py-3 px-4 text-black">{item.themename}</td>
                  <td className="border-b py-3 px-4 text-black flex items-center">{item.title}</td>
                  <td className="text-lg border-b py-3 px-4 text-right pr-9 text-black">&gt;</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Referee;
