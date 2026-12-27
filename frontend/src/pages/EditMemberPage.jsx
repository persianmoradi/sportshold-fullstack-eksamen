 // hvad læser id'et fra adressen?
import { useState, useEffect } from "react";
import MemberForm from "../components/members/MemberForm.jsx";
import { useParams, useNavigate } from "react-router";
import { getMemberById, updateMember } from "../api/memberApi.js";




export default function EditMemberPage () {


    const [member, setMember] = useState(null);
    const {id} = useParams();
    const navigate = useNavigate();

    async function handleSubmit(updated) {
        await updateMember(id, updated);
        navigate(`/members/${id}`);
        
    }
    
    useEffect(() => {
        getMemberById(id).then(data => setMember(data));
    },[id]);

    if (!member) return <p> Henter...</p>

    return (
        <div>
            <h1>Rediger</h1>
            <p>{member.name}</p>
            <MemberForm
            initialValues={member}
            isEdit={true}
            submitLabel="Gem"
            onSubmit={handleSubmit}
            />    
        </div>
    );
    
}