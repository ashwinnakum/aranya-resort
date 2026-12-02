import { useEffect, useState } from "react"
import { Link, NavLink, useLocation, useNavigate } from "react-router"
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react"
import { SignOut, User as UserIcon, CalendarCheck } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { NAV_LINKS, SITE } from "@/data/site"
import { useApp } from "@/state/AppState"
import { cn } from "@/lib/utils"
import { Logo } from "./Logo"

const FLUID = [0.32, 0.72, 0, 1] as const

/** Pages that start on a light background: the nav needs its solid style from the top. */
const SOLID_ROUTES = ["/login", "/register", "/forgot-password", "/book"]

/** Hamburger whose two lines rotate into an X (never just disappear). */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block size-5" aria-hidden>
      <span
        className={cn(
          "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
          open ? "top-[9px] rotate-45" : "top-[5px]"
        )}
      />
      <span
        className={cn(
          "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
          open ? "top-[9px] -rotate-45" : "top-[13px]"
        )}
      />
    </span>
  )
}

function AccountMenu() {
  const { user, logout } = useApp()
  const navigate = useNavigate()
  if (!user)
    return (
      <Button asChild variant="ghost" size="sm" className="hidden rounded-full text-sm font-semibold md:inline-flex">
        <Link to="/login">Sign in</Link>
      </Button>
    )
  const initials = user.name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full" aria-label="Account menu">
          <span className="grid size-8 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
            {initials}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="flex flex-col">
          <span>{user.name}</span>
          <span className="text-xs font-normal text-muted-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onSelect={() => navigate("/account")}>
            <UserIcon />
            My account
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => navigate("/account#bookings")}>
            <CalendarCheck />
            My bookings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => {
            logout()
            navigate("/")
          }}
        >
          <SignOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const { scrollY } = useScroll()
  const reduce = useReducedMotion()
  const { user } = useApp()
  const solid = SOLID_ROUTES.includes(pathname)

  // Hide the island while scrolling down, show it again on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 240 && y > prev && !open)
  })

  // Close the menu when the route changes. Adjusting state during render is the
  // React-recommended alternative to an effect for this.
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : ""
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4"
        initial={reduce ? false : { y: -120 }}
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.7, ease: FLUID }}
      >
        <nav
          aria-label="Main"
          className={cn(
            "mt-6 flex w-full max-w-5xl items-center gap-2 rounded-full border py-2 pr-2 pl-5 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
            scrolled || open || solid
              ? "border-border/70 bg-background/75 text-foreground shadow-lg shadow-black/5 backdrop-blur-xl"
              : "border-white/20 bg-black/15 text-white backdrop-blur-md"
          )}
        >
          <Link to="/" aria-label={`${SITE.name} home`} className="mr-auto">
            <Logo />
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    cn(
                      "relative rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-500",
                      isActive ? "opacity-100" : "opacity-75 hover:opacity-100"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-dot"
                          className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-current"
                          transition={{ duration: 0.6, ease: FLUID }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <AccountMenu />
          <Button asChild size="sm" className="rounded-full px-4 text-sm font-semibold">
            <Link to="/book">Book your stay</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <MenuIcon open={open} />
          </Button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-background/85 px-6 pt-32 pb-10 backdrop-blur-3xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: FLUID }}
          >
            <ul className="flex flex-col gap-2">
              {[...NAV_LINKS, ...(user ? [{ label: "My account", to: "/account" }] : [{ label: "Sign in", to: "/login" }])].map((l, i) => (
                <li key={l.to} className="overflow-hidden">
                  <motion.div
                    initial={{ y: 48, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 24, opacity: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 + i * 0.05, ease: FLUID }}
                  >
                    <NavLink
                      to={l.to}
                      className={({ isActive }) =>
                        cn("block py-1 text-4xl font-semibold tracking-tight", isActive ? "text-clay" : "text-foreground")
                      }
                    >
                      {l.label}
                    </NavLink>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              className="mt-auto flex flex-col gap-1 text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
            >
              <a href={SITE.phoneHref} className="text-base font-semibold text-foreground">
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
