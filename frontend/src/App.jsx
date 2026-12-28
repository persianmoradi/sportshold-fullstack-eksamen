import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/layout/Layout.jsx";
import DashboardPage from "./pages/dashboard/DashboardPage.jsx";
import TeamsPage from "./pages/teams/TeamsPage.jsx";
import TeamDetailPage from "./pages/teams/TeamDetailPage.jsx";
import CreateTeamPage from "./pages/teams/CreateTeamPage.jsx";
import EditTeamPage from "./pages/teams/EditTeamPage.jsx";
import CreateMemberPage from "./pages/members/CreateMemberPage.jsx";
import MembersPage from "./pages/members/MembersPage.jsx";
import TrainingsPage from "./pages/trainings/TrainingsPage.jsx";
import TrainingDetailPage from "./pages/trainings/TrainingDetailPage.jsx";
import EditTrainingPage from "./pages/trainings/EditTrainingPage.jsx";
import CreateTrainingPage from "./pages/trainings/CreateTrainingPage.jsx";
import MemberDetailPage from "./pages/members/MemberDetailPage.jsx";
import EditMemberPage from "./pages/members/EditMemberPage.jsx";
import CoachesPage from "./pages/coaches/CoachesPage.jsx";
import CreateCoachPage from "./pages/coaches/CreateCoachPage.jsx";
import EditCoachPage from "./pages/coaches/EditCoachPage.jsx";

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