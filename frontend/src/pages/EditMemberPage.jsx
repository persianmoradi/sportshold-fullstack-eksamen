 // hvad læser id'et fra adressen?
import { useState, useEffect } from "react";
import MemberForm from "../components/members/MemberForm.jsx";
import { useParams, useNavigate } from "react-router";
import { getMemberById, updateMember } from "../api/memberApi.js";
import ErrorMessage from "../components/common/ErrorMessage.jsx";



export default function EditMemberPage () {


    const [member, setMember] = useState(null);
    const {id} = useParams();
    const navigate = useNavigate();
    const [error, setError] = useState("");


    async function handleSubmit(updated) {
        setError("");

        try {
        await updateMember(id, updated);
        navigate(`/members/${id}`);
        } catch (error) {
            setError(error.message);
        }
        
    }
    
    useEffect(() => {
        getMemberById(id).then(data => setMember(data));
    },[id]);

    if (!member) return <p> Henter...</p>

    return (
        <div>
            <h1>Rediger</h1>
            <ErrorMessage message={error}></ErrorMessage>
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