import { BrowserRouter, Routes, Route } from "react-router";
import TeamsPage from "./pages/TeamsPage.jsx";
import TeamDetailPage from "./pages/TeamDetailPage.jsx";
import CreateTeamPage from "./pages/CreateTeamPage.jsx";
import EditTeamPage from "./pages/EditTeamPage.jsx";
import CreateMemberPage from "./pages/CreateMemberPage.jsx";
import MembersPage from "./pages/MembersPage.jsx";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<TeamsPage />} />
                <Route path="/teams" element={<TeamsPage />} />
                <Route path="/teams/:id" element={<TeamDetailPage />} />
                <Route path="/teams/create" element={<CreateTeamPage />} />
                <Route path="/teams/:id/edit" element={<EditTeamPage />} />
                <Route path="/members/create" element={<CreateMemberPage />} />
                <Route path="/members" element={<MembersPage />} />
            </Routes>
        </BrowserRouter>
    );
}