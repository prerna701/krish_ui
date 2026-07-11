import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import AdminLayout from '../layouts/AdminLayout';
import Home from '../pages/Home';
import TreatmentsList from '../pages/TreatmentsList';
import SkinTreatment from '../pages/SkinTreatment';
import Confirmation from '../pages/Confirmation';
import BeforeAfterPage from '../pages/BeforeAfterPage';
import RitualProcessPage from '../pages/RitualProcessPage';
import RitualBenefitsPage from '../pages/RitualBenefitsPage';
import AftercareProtocolPage from '../pages/AftercareProtocolPage';
import RitualResultsPage from '../pages/RitualResultsPage';

const AppRouter = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/treatments" element={<TreatmentsList />} />
                <Route path="/treatment/:id" element={<SkinTreatment />} />
                <Route path="/confirmation" element={<Confirmation />} />
                <Route path="/results" element={<BeforeAfterPage />} />
                <Route path="/treatment/:id/process" element={<RitualProcessPage />} />
                <Route path="/treatment/:id/benefits" element={<RitualBenefitsPage />} />
                <Route path="/treatment/:id/aftercare" element={<AftercareProtocolPage />} />
                <Route path="/treatment/:id/results" element={<RitualResultsPage />} />
            </Route>

            {/* Auth Routes */}
            <Route element={<AuthLayout />}>
                {/* <Route path="/login" element={<Login />} /> */}
            </Route>

            {/* Admin Routes */}
            <Route element={<AdminLayout />}>
                {/* <Route path="/admin" element={<AdminDashboard />} /> */}
            </Route>
        </Routes>
    );
};

export default AppRouter;
