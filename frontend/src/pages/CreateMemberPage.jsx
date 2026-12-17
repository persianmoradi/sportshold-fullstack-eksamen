import MemberForm from "../components/members/MemberForm.jsx";
import { sports } from "../mocks/sports.js";

export default function CreateMemberPage() {

    function handleSubmit(member) {
        console.log(member);
    }

    return (
        <div>
            <h1>Opret medlem</h1>
            <MemberForm
                sports={sports}
                onSubmit={handleSubmit}
                submitLabel="Opret medlem"
            />
        </div>
    );
}