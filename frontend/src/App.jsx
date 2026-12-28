import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/layout/Layout.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import TeamsPage from "./pages/TeamsPage.jsx";
import TeamDetailPage from "./pages/TeamDetailPage.jsx";
import CreateTeamPage from "./pages/CreateTeamPage.jsx";
import EditTeamPage from "./pages/EditTeamPage.jsx";
import CreateMemberPage from "./pages/CreateMemberPage.jsx";
import MembersPage from "./pages/MembersPage.jsx";
import TrainingsPage from "./pages/TrainingsPage.jsx";
import TrainingDetailPage from "./pages/TrainingDetailPage.jsx";
import EditTrainingPage from "./pages/EditTrainingPage.jsx";
import CreateTrainingPage from "./pages/CreateTrainingPage.jsx";
import MemberDetailPage from "./pages/MemberDetailPage.jsx";
import EditMemberPage from "./pages/EditMemberPage.jsx";
import CoachesPage from "./pages/CoachesPage.jsx";
import CreateCoachPage from "./pages/CreateCoachPage.jsx";
import EditCoachPage from "./pages/EditCoachPage.jsx";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<DashboardPage />} />
                    <Route path="/teams" element={<TeamsPage />} />
                    <Route path="/teams/:id" element={<TeamDetailPage />} />
                    <Route path="/teams/create" element={<CreateTeamPage />} />
                    <Route path="/teams/:id/edit" element={<EditTeamPage />} />
                    <Route path="/members/create" element={<CreateMemberPage />} />
                    <Route path="/members" element={<MembersPage />} />
                    <Route path="/trainings" element={<TrainingsPage />} />
                    <Route path="/trainings/create" element={<CreateTrainingPage />} />
                    <Route path="/trainings/:id" element={<TrainingDetailPage />} />
                    <Route path="/trainings/:id/edit" element={<EditTrainingPage />} />
                    <Route path="/members/:id" element={<MemberDetailPage />} /> 
                    <Route path="/members/:id/edit" element={<EditMemberPage />} />
                    <Route path="/coaches" element={<CoachesPage />} />
                    <Route path="/coaches/create" element={<CreateCoachPage />} />
                    <Route path="/coaches/:id/edit" element={<EditCoachPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}