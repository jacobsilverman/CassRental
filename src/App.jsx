import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Property from './pages/Property.jsx'
import BookingCalendar from './pages/BookingCalendar.jsx'
import Contact from './pages/Contact.jsx'
import Account from './pages/Account.jsx'
import SignIn from './pages/SignIn.jsx'
import NotFound from './pages/NotFound.jsx'

// Keeps earlier /book links working.
function OldBookLink() {
  return <Navigate to={`/calendar${useLocation().search}`} replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="stays/:slug" element={<Property />} />
        <Route path="calendar" element={<BookingCalendar />} />
        <Route path="book" element={<OldBookLink />} />
        <Route path="contact" element={<Contact />} />
        <Route path="sign-in" element={<SignIn />} />
        <Route path="account" element={<Account />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
