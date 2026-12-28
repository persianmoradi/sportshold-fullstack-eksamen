import {useState, useEffect} from "react"
import MemberTable from "../../components/members/MemberTable.jsx"
import { getMembers } from "../../api/memberApi.js";
import SearchFilterBar from "../../components/common/SearchFilterBar.jsx";
import Select from "../../components/common/Select.jsx";
import { Link } from "react-router";


export default function MembersPage() {
    const [members, setMembers] = useState([]);
    const [search, setSearch] = useState("");
    const [sport, setSport] = useState("");
    const [gender, setGender] = useState("");


const sportOptions = [...new Set(members.flatMap(member => member.sports))]
    .map(name => ({ value: name, label: name }));

const genderOptions = [
    { value: "male", label: "Mand" },
    { value: "female", label: "Kvinde" }
];

const filteredMembers = members.filter(member => {
    if (sport !== "" && !member.sports.includes(sport)) return false;
    if (gender !== "" && member.gender !== gender) return false;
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
            <div className="filters">
                <Select
                    label="Sport"
                    value={sport}
                    onChange={event => setSport(event.target.value)}
                    options={sportOptions}
                    placeholder="Alle sportsgrene"
                />

                <Select
                    label="Køn"
                    value={gender}
                    onChange={event => setGender(event.target.value)}
                    options={genderOptions}
                    placeholder="Alle"
                />
            </div>
            <MemberTable members={filteredMembers} />
        </div>
    );
}