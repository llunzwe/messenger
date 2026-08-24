import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom"
import { TooltipProvider } from "@workspace/ui/components/tooltip"
import { Toaster } from "@workspace/ui/components/sonner"
import { MainLayoutWrapper } from "./components/layout/MainLayoutWrapper"

// Import all screens
import SplashScreen from "./pages/splash"
import WelcomeScreen from "./pages/welcome"
import PhoneNumberPage from "./pages/auth/login"
import VerifyPage from "./pages/auth/verify"
import SetupProfilePage from "./pages/auth/setup-profile"
import ChatsHomePage from "./pages/chats/index"
import ChatPage from "./pages/chats/[id]"
import GroupChatPage from "./pages/chats/group/[id]"
import NewChatPage from "./pages/chats/new-chat"
import SelectContactsPage from "./pages/chats/select-contacts"
import NewGroupPage from "./pages/chats/new-group"
import GroupInfoPage from "./pages/chats/group-info"
import ChatInfoPage from "./pages/chats/[id]/info"
import SharedMediaPage from "./pages/chats/[id]/media"
import SearchPage from "./pages/search/index"
import GroupsPage from "./pages/groups/index"
import ContactsPage from "./pages/contacts/index"
import ProfilePage from "./pages/profile/index"
import StarredMessagesPage from "./pages/starred/index"
import StatusPage from "./pages/status/index"
import ArchivedChatsPage from "./pages/chats/archived"

// Settings pages
import SettingsPage from "./pages/settings/index"
import AccountSettingsPage from "./pages/settings/account"
import NotificationsSettingsPage from "./pages/settings/notifications"
import PrivacySettingsPage from "./pages/settings/privacy"
import AppearanceSettingsPage from "./pages/settings/appearance"
import StorageSettingsPage from "./pages/settings/storage"
import ChatSettingsPage from "./pages/settings/chat"
import LinkedDevicesPage from "./pages/settings/devices"
import BlockedContactsPage from "./pages/settings/blocked"
import HelpPage from "./pages/settings/help"
import InvitePage from "./pages/settings/invite"

function MobileFrame({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-100 sm:p-4">
      <div
        key={location.pathname}
        className="relative h-full w-full overflow-hidden bg-background sm:h-full sm:w-[420px] sm:max-w-md sm:rounded-3xl sm:shadow-2xl"
      >
        {children}
      </div>
    </div>
  )
}

function App() {
  return (
    <TooltipProvider>
      <BrowserRouter>
        <MobileFrame>
          <Routes>
            {/* Auth */}
            <Route path="/" element={<SplashScreen />} />
            <Route path="/welcome" element={<WelcomeScreen />} />
            <Route path="/phone" element={<PhoneNumberPage />} />
            <Route path="/verify" element={<VerifyPage />} />
            <Route path="/setup-profile" element={<SetupProfilePage />} />

            {/* Main App with bottom nav */}
            <Route element={<MainLayoutWrapper />}>
              <Route path="/chats" element={<ChatsHomePage />} />
              <Route path="/groups" element={<GroupsPage />} />
              <Route path="/contacts" element={<ContactsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>

            {/* Chat detail & sub-pages */}
            <Route path="/chats/:id" element={<ChatPage />} />
            <Route path="/chats/info/:id" element={<ChatInfoPage />} />
            <Route path="/chats/media/:id" element={<SharedMediaPage />} />
            <Route path="/chats/group/:id" element={<GroupChatPage />} />
            <Route path="/chats/group/:id/info" element={<GroupInfoPage />} />
            <Route path="/chats/new" element={<NewChatPage />} />
            <Route
              path="/chats/select-contacts"
              element={<SelectContactsPage />}
            />
            <Route path="/chats/new-group" element={<NewGroupPage />} />
            <Route path="/chats/archived" element={<ArchivedChatsPage />} />

            {/* Other pages */}
            <Route path="/search" element={<SearchPage />} />
            <Route path="/status" element={<StatusPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/starred" element={<StarredMessagesPage />} />

            {/* Settings sub-pages */}
            <Route path="/settings/account" element={<AccountSettingsPage />} />
            <Route
              path="/settings/notifications"
              element={<NotificationsSettingsPage />}
            />
            <Route path="/settings/privacy" element={<PrivacySettingsPage />} />
            <Route
              path="/settings/appearance"
              element={<AppearanceSettingsPage />}
            />
            <Route path="/settings/storage" element={<StorageSettingsPage />} />
            <Route path="/settings/chat" element={<ChatSettingsPage />} />
            <Route path="/settings/devices" element={<LinkedDevicesPage />} />
            <Route path="/settings/blocked" element={<BlockedContactsPage />} />
            <Route path="/settings/help" element={<HelpPage />} />
            <Route path="/settings/invite" element={<InvitePage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MobileFrame>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </TooltipProvider>
  )
}

export default App
