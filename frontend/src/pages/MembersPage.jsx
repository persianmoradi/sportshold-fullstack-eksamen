import {useState, useEffect} from "react"
import MemberTable from "../components/members/MemberTable.jsx"
import { getMembers } from "../api/memberApi.js";
import SearchFilterBar from "../components/common/SearchFilterBar.jsx";
import { Link } from "react-router";


export default function MembersPage() {
    const [members, setMembers] = useState([]);
    const [search, setSearch] = useState("");


const filteredMembers = members.filter(member => {
    const alt = `${member.name} ${member.email} ${member.gender} ${member.birth_date} ${member.sports.join(" ")}`.toLowerCase();
    return alt.includes(search.toLowerCase());
});

    useEffect(() => {
        getMembers().then(data => setMembers(data));
    }, []);

    return (
        <div>
            <h1>Medlemmer</h1>
            <Link className="button" to="/members/create">Opret nyt medlem</Link>
            <SearchFilterBar search={search} onSearchChange={setSearch} />
            <MemberTable members={filteredMembers} />
        </div>
    );
}