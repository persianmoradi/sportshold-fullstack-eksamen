import {useState, useEffect} from "react"
import MemberTable from "../components/members/MemberTable.jsx"
import { getMembers } from "../api/memberApi.js";

export default function MembersPage() {
    const [members, setMembers] = useState([]);

    useEffect(() => {
        getMembers().then(data => setMembers(data));
    }, []);

    return (
        <div>
            <h1>Medlemmer</h1>
            <MemberTable members={members} />
        </div>
    );
}