import { Navigate, Route, Routes } from 'react-router';
import { Root } from './App.styled';
import { Footer } from './components/footer/Footer';
import { ForVendorsPage } from './pages/for-vendors/ForVendorsPage';
import { MainPage } from './pages/main-page/MainPage';
import { StatutesPage } from './pages/StatutesPage';
import { HallMapPage } from './pages/HallMapPage';
import { EditorPage } from './pages/EditorPage';
import { VendorStatutePage } from './pages/vendor/statute/VendorStatutePage';
import { VendorFormPage } from './pages/vendor/apply/VendorFormPage';
import { WorkshopFormPage } from './pages/workshops/apply/WorkshopFormPage';
import { VendorsApplicationsPage } from './pages/admin/vendors/applications/VendorsApplicationsPage';
import { WorkshopsApplicationsPage } from './pages/admin/workshops/applications/WorkshopsApplicationsPage';
import { AdminUsersPage } from './pages/admin/users/AdminUsersPage';
import { AdminNewsletterPage } from './pages/admin/newsletter/AdminNewsletterPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminSettingsPage } from './pages/admin/settings/AdminSettingsPage';
import { GlobalStyle } from './styles/global-styles';

export const App = () => {
  return (
    <>
      <GlobalStyle />

      <Root id="root">
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<MainPage />} />
          <Route path="/info-for-vendors" element={<ForVendorsPage />} />
          <Route path="/statutes" element={<StatutesPage />} />
          <Route path="/hall" element={<HallMapPage />} />
          <Route path="/vendor/statute" element={<VendorStatutePage />} />
          <Route path="/info-for-vendors-statue" element={<Navigate to="/vendor/statute" replace />} />
          <Route path="/vendor/apply" element={<VendorFormPage />} />
          <Route path="/workshops/apply" element={<WorkshopFormPage />} />
          <Route path="/editor" element={<Navigate to="/admin/editor" replace />} />
          <Route path="/vendor-form" element={<Navigate to="/vendor/apply" replace />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/vendors/applications" replace />} />
            <Route path="editor" element={<EditorPage />} />
            <Route path="vendor-form" element={<Navigate to="/vendor/apply" replace />} />
            <Route path="vendors/applications" element={<VendorsApplicationsPage />} />
            <Route path="workshops/applications" element={<WorkshopsApplicationsPage />} />
            <Route path="newsletter" element={<AdminNewsletterPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>
        </Routes>

        <Footer />
      </Root>
    </>
  );
};
