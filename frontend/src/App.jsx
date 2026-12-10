
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateEvent from './pages/CreateEvent';
import MyEvents from './pages/MyEvents';
import EventPageBuilder from './pages/EventPageBuilder';
import RegistrationFormBuilder from './pages/RegistrationFormBuilder';
import PublicEvent from './pages/PublicEvent';
import TicketCategoryBuilder from './pages/TicketCategoryBuilder';
import ParticipantRegistration from './pages/ParticipantRegistration';
import Participants from './pages/Participants';
import PublicHome from './pages/PublicHome';

function App() {

    return (
        <BrowserRouter>
            <Routes>

                {/* Public homepage */}
                <Route path="/" element={<PublicHome />} />

                {/* Organizer authentication */}
                <Route path="/organizer-login" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Organizer dashboard */}
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/create-event" element={<CreateEvent />} />
                <Route path="/my-events" element={<MyEvents />} />

                {/* Event management */}
                <Route
                    path="/events/:eventId/page-builder"
                    element={<EventPageBuilder />}
                />

                <Route
                    path="/events/:eventId/registration-builder"
                    element={<RegistrationFormBuilder />}
                />

                <Route
                    path="/events/:eventId/ticket-categories"
                    element={<TicketCategoryBuilder />}
                />

                <Route
                    path="/events/:eventId/participant-registration"
                    element={<ParticipantRegistration />}
                />

                <Route
                    path="/events/:eventId/participants"
                    element={<Participants />}
                />

                {/* Public event pages */}
                <Route
                    path="/public/events/:slug"
                    element={<PublicEvent />}
                />

                <Route
                    path="/public/events/:slug/register"
                    element={<ParticipantRegistration />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
