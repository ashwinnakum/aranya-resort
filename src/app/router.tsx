import { lazy } from "react"
import { createBrowserRouter } from "react-router"
import { RootLayout } from "@/components/layout/RootLayout"

// Every page is lazy-loaded so the first visit stays fast.
const HomePage = lazy(() => import("@/pages/home/HomePage"))
const StaysPage = lazy(() => import("@/pages/stays/StaysPage"))
const VillaPage = lazy(() => import("@/pages/stays/VillaPage"))
const BookPage = lazy(() => import("@/pages/book/BookPage"))
const ExperiencesPage = lazy(() => import("@/pages/experiences/ExperiencesPage"))
const DiningPage = lazy(() => import("@/pages/dining/DiningPage"))
const GalleryPage = lazy(() => import("@/pages/gallery/GalleryPage"))
const AboutPage = lazy(() => import("@/pages/about/AboutPage"))
const ContactPage = lazy(() => import("@/pages/contact/ContactPage"))
const PolicyPage = lazy(() => import("@/pages/policies/PolicyPage"))
const LoginPage = lazy(() => import("@/pages/auth/LoginPage"))
const RegisterPage = lazy(() => import("@/pages/auth/RegisterPage"))
const ForgotPasswordPage = lazy(() => import("@/pages/auth/ForgotPasswordPage"))
const AccountPage = lazy(() => import("@/pages/auth/AccountPage"))
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"))

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "stays", element: <StaysPage /> },
      { path: "stays/:slug", element: <VillaPage /> },
      { path: "book", element: <BookPage /> },
      { path: "experiences", element: <ExperiencesPage /> },
      { path: "dining", element: <DiningPage /> },
      { path: "gallery", element: <GalleryPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "policies/:policy", element: <PolicyPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
      { path: "forgot-password", element: <ForgotPasswordPage /> },
      { path: "account", element: <AccountPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
])
