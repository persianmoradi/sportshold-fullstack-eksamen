import { useState, useEffect } from "react";
import MemberInfo from "../components/members/MemberInfo.jsx";
import { getMemberById } from "../api/memberApi.js";
import { getTeamById, getTeams } from "../api/teamApi.js"; 
import MemberTeams from "../components/members/MemberTeams.jsx";
import { getCoaches } from "../api/coachApi.js";
import ConfirmDialog from "../components/common/ConfirmDialog.jsx";
import { deleteMember } from "../api/memberApi.js";   // ret den eksisterende import, så den også har deleteMember
import { useParams, useNavigate, Link } from "react-router";
import ErrorMessage from "../components/common/ErrorMessage.jsx"




export default function MemberDetailPage () {
    const [member, setMember] = useState (null);
    const {id} = useParams();
    const [teams, setTeams] = useState ([]);
    const [coaches, setCoaches] = useState ([]);
    const [showConfirm, setShowConfirm] = useState(false)
    const navigate = useNavigate();
    const [error, setError] = useState("");


    
    useEffect(() => {
        getMemberById(id).then(data => setMember(data));
        getTeams().then(data => setTeams (data));  
        getCoaches().then(data => setCoaches(data));

    }, [id]);

        
  
    async function handleDelete() {
        setError("");
        setShowConfirm(false);

        try {
        await deleteMember(id);
        navigate("/members");
        } catch (error){
            setError(error.message);
        }
    
    }
    if (!member) return <p>Henter...</p>;

    const memberTeams = teams.filter(team => team.member_ids.includes(member.id));

    return (
    <div>
        <ErrorMessage message={error} />
        <MemberInfo member={member} />
        <MemberTeams teams={memberTeams} coaches={coaches} />
        
        <button onClick={() => setShowConfirm(true)}>Slet medlem</button>

        {showConfirm && (
        <ConfirmDialog 
            message="Er du sikker på, at du vil slette medlemet?"
            onConfirm={handleDelete}
            onCancel={() => setShowConfirm(false)}
        /> 
        )}

        <Link to={`/members/${id}/edit`}>Rediger</Link>

    </div>
)}