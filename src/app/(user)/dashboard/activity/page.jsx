import InvitationsDropdown from "@/component/invitationDropdown";

export default function ActivityPage() {

    // const {
    //     pendingInvitations
    // } = useWorkspace();

    return (
        <div className="p-6">

            <h1 className="text-xl font-bold">
                Activity
            </h1>

            <div className="mt-4">
                <InvitationsDropdown />
            </div>

        </div>
    );
}