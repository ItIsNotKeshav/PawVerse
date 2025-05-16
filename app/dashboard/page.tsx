"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Menu,
  X,
  User,
  LogOut,
  Home,
  MapPin,
  Stethoscope,
  Scale,
  BarChart3,
  Bell,
  Search,
  ChevronLeft,
  ChevronRight,
  Check,
  AlertCircle,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PawMatch } from "@/components/dashboard/paw-match";
import { FeedMap } from "@/components/dashboard/feed-map";
import { VetNet } from "@/components/dashboard/vet-net";
import { LawPaw } from "@/components/dashboard/law-paw";
import { PawPortal } from "@/components/dashboard/paw-portal";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import ApplicationsPage from "./approvals/page";
import { useUserStore } from "@/store/userStore";
import Image from "next/image";
import { ChatButton } from "@/components/ChatButton";

// Dummy notifications data
const notifications = [
  {
    id: 1,
    title: "New adoption request",
    description: "Luna has a new adoption request from Sarah Johnson",
    time: "5 minutes ago",
    read: false,
    type: "success",
  },
  {
    id: 2,
    title: "Feeding drive reminder",
    description: "Central Park feeding drive starts in 1 hour",
    time: "1 hour ago",
    read: false,
    type: "info",
  },
  {
    id: 3,
    title: "Vet appointment confirmed",
    description: "Appointment with Dr. Chen confirmed for tomorrow at 10:00 AM",
    time: "3 hours ago",
    read: true,
    type: "success",
  },
  {
    id: 4,
    title: "Campaign goal reached",
    description: "Winter Shelter Drive has reached its fundraising goal!",
    time: "Yesterday",
    read: true,
    type: "success",
  },
  {
    id: 5,
    title: "Abuse report submitted",
    description: "A new abuse report has been submitted and requires review",
    time: "2 days ago",
    read: true,
    type: "warning",
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [unreadNotifications, setUnreadNotifications] = useState(
    notifications.filter((n) => !n.read).length,
  );
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const mainContentRef = useRef<HTMLDivElement>(null);
  const { setAuthenticated } = useUserStore();

  const handleLogout = () => {
    setTimeout(() => {
      setAuthenticated(false);
      router.push("/");
    }, 500);
  };

  const markAllAsRead = () => {
    setUnreadNotifications(0);
  };

  // Reset scroll position when changing sections
  useEffect(() => {
    if (mainContentRef.current) {
      mainContentRef.current.scrollTop = 0;
      window.scrollTo(0, 0);
    }
  }, [activeSection]);

  // Close notifications dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target as Node)
      ) {
        setIsNotificationsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "pawmatch", label: "PawMatch", icon: Heart },
    { id: "feedmap", label: "FeedMap", icon: MapPin },
    { id: "vetnet", label: "VetNet", icon: Stethoscope },
    { id: "lawpaw", label: "LawPaw", icon: Scale },
    { id: "pawportal", label: "PawPortal", icon: BarChart3 },
    { id: "approvals", label: "Approval", icon: Check },
  ];

  const renderActiveSection = () => {
    switch (activeSection) {
      case "pawmatch":
        return <PawMatch />;
      case "feedmap":
        return <FeedMap />;
      case "vetnet":
        return <VetNet />;
      case "lawpaw":
        return <LawPaw />;
      case "pawportal":
        return <PawPortal />;
      case "approvals":
        return <ApplicationsPage />;
      default:
        return <DashboardOverview onNavigate={setActiveSection} />;
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <Check className="h-5 w-5 text-[#58B8B2]" />;
      case "warning":
        return <AlertCircle className="h-5 w-5 text-[#F65075]" />;
      case "info":
        return <Info className="h-5 w-5 text-[#FFC49B]" />;
      default:
        return <Bell className="h-5 w-5 text-[#7AD3D1]" />;
    }
  };

  return (
    
    <div className="min-h-screen bg-[#F0FFFF]/50 flex pet-emoji-pattern">
      <ChatButton />
      {/* Floating Sidebar Toggle Button - Always visible */}

      {/* Floating Sidebar - Desktop */}
      <div
        className="fixed left-0 top-1/2 transform -translate-y-1/2 w-8 h-16 bg-white rounded-r-full flex items-center justify-center shadow-md cursor-pointer z-40"
        onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      >
        {isSidebarCollapsed ? (
          <ChevronRight size={16} className="text-[#2B6670]" />
        ) : (
          <ChevronLeft size={16} className="text-[#2B6670]" />
        )}
      </div>
      <AnimatePresence>
        {!isSidebarCollapsed && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] }}
            className="hidden md:flex floating-sidebar fixed h-[90vh] my-[5vh] z-30 flex-col w-64"
          >
            <div className="p-6 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full gradient-teal flex items-center justify-center">
                  <Image src="/logo.png" alt="Logo" className="rounded-sm" width={40} height={40} />
                </div>
                <span className="text-2xl font-bold text-[#1A4A52]">
                  PawVerse
                </span>
              </Link>
            </div>

            <nav className="flex-1 px-4 py-6 overflow-y-auto">
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveSection(item.id)}
                      className={`flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg transition-colors ${
                        activeSection === item.id
                          ? "bg-[#A0DADC]/10 text-[#1A4A52] font-medium"
                          : "text-[#2B6670] hover:text-[#1A4A52] hover:bg-[#A0DADC]/10"
                      }`}
                    >
                      <item.icon size={20} />
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="p-4 border-t border-[#A0DADC]/30">
              <Button
                variant="ghost"
                className="w-full justify-start text-[#F65075] hover:text-[#F65075]/90 hover:bg-[#F65075]/10"
                onClick={handleLogout}
              >
                <LogOut size={18} className="mr-2" />
                Log Out
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar - Mobile */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] }}
            className="md:hidden fixed inset-0 z-50 flex"
          >
            <div className="w-64 bg-white h-full shadow-lg">
              <div className="p-6 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full gradient-teal flex items-center justify-center">
                    <Heart className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-xl font-bold text-[#1A4A52]">
                    PawVerse
                  </span>
                </Link>
                <button onClick={() => setIsSidebarOpen(false)}>
                  <X size={24} className="text-[#1A4A52]" />
                </button>
              </div>

              <nav className="px-4 py-6">
                <ul className="space-y-2">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          setActiveSection(item.id);
                          setIsSidebarOpen(false);
                        }}
                        className={`flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg transition-colors ${
                          activeSection === item.id
                            ? "bg-[#A0DADC]/10 text-[#1A4A52] font-medium"
                            : "text-[#2B6670] hover:text-[#1A4A52] hover:bg-[#A0DADC]/10"
                        }`}
                      >
                        <item.icon size={20} />
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="p-4 border-t border-[#A0DADC]/30">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-[#F65075] hover:text-[#F65075]/90 hover:bg-[#F65075]/10"
                  onClick={handleLogout}
                >
                  <LogOut size={18} className="mr-2" />
                  Log Out
                </Button>
              </div>
            </div>

            <div
              className="flex-1 bg-black/20"
              onClick={() => setIsSidebarOpen(false)}
            ></div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div
        className={`flex-1 transition-all duration-300 ${
          isSidebarCollapsed ? "md:ml-0" : "md:ml-64"
        }`}
        ref={mainContentRef}
      >
        {/* Header - Fixed to the top and full width */}
        <header className="bg-transparent py-4 px-6 sticky top-0 z-20 w-full">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                className="md:hidden text-[#1A4A52]"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu size={24} />
              </button>
              <h1 className="text-xl font-bold text-[#1A4A52]">
                {navItems.find((item) => item.id === activeSection)?.label ||
                  "Dashboard"}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7AD3D1]"
                  size={18}
                />
                <Input
                  placeholder="Search..."
                  className="pl-10 w-64 border-[#A0DADC] focus:border-[#58B8B2] input-no-ring"
                />
              </div>

              {/* Custom Notifications Dropdown */}
              <div className="relative" ref={notificationsRef}>
                <button
                  className="relative text-[#1A4A52]"
                  onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                >
                  <Bell size={20} />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#F65075] rounded-full text-white text-xs flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </button>

                {/* Dropdown Content */}
                <AnimatePresence>
                  {isNotificationsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg overflow-hidden z-50"
                    >
                      <div className="flex items-center justify-between p-4 border-b border-[#A0DADC]/30">
                        <h3 className="font-medium text-[#1A4A52]">
                          Notifications
                        </h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs text-[#58B8B2] hover:text-[#58B8B2]/80"
                          onClick={markAllAsRead}
                        >
                          Mark all as read
                        </Button>
                      </div>
                      <div className="max-h-[400px] overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-center text-[#7AD3D1]">
                            <p>No notifications</p>
                          </div>
                        ) : (
                          notifications.map((notification) => (
                            <div
                              key={notification.id}
                              className={`p-4 border-b border-[#A0DADC]/30 hover:bg-[#A0DADC]/5 cursor-pointer ${
                                !notification.read ? "bg-[#A0DADC]/10" : ""
                              }`}
                            >
                              <div className="flex gap-3">
                                <div className="flex-shrink-0 mt-1">
                                  {getNotificationIcon(notification.type)}
                                </div>
                                <div>
                                  <p className="font-medium text-[#1A4A52]">
                                    {notification.title}
                                  </p>
                                  <p className="text-sm text-[#2B6670]">
                                    {notification.description}
                                  </p>
                                  <p className="text-xs text-[#7AD3D1] mt-1">
                                    {notification.time}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                      <div className="p-2 border-t border-[#A0DADC]/30 text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs text-[#1A4A52] w-full"
                        >
                          View all notifications
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="h-8 w-8 rounded-full bg-[#A0DADC] flex items-center justify-center">
                <User className="h-5 w-5 text-[#1A4A52]" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content - Add left padding on desktop to account for sidebar */}
        <main className={`p-6 transition-all duration-300`}>
          {renderActiveSection()}
        </main>
      </div>
    </div>
  );
}
