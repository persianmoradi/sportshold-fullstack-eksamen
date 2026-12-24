import { useState, useEffect } from "react";
import { useParams } from "react-router";
import MemberInfo from "../components/members/MemberInfo.jsx";
import { getMemberById } from "../api/memberApi.js";
import { getTeamById, getTeams } from "../api/teamApi.js"; 
import MemberTeams from "../components/members/MemberTeams.jsx";
import { getCoaches } from "../api/coachApi.js";

export default function MemberDetailPage () {
    const [member, setMember] = useState (null);
    const {id} = useParams();
    const [teams, setTeams] = useState ([]);
    const [coaches, setCoaches] = useState ([]);


    
    useEffect(() => {
        getMemberById(id).then(data => setMember(data));
        getTeams().then(data => setTeams (data));  
        getCoaches().then(data => setCoaches(data));


    }, [id]);

        
  

    if (!member) return <p>Henter...</p>;

    const memberTeams = teams.filter(team => team.member_ids.includes(member.id));

    return (
    <div>
        <MemberInfo member={member} />
        <MemberTeams teams={memberTeams} coaches={coaches} />

    </div>
)}