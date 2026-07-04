import { Link, useLocation } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { LayoutDashboard, Building, Users, CalendarCheck, Search } from "lucide-react";

export default function BottomNav() {
  const [location] = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { href: "/", label: t('dashboard'), icon: LayoutDashboard },
    { href: "/properties", label: t('properties'), icon: Building },
    { href: "/clients", label: t('clients'), icon: Users },
    { href: "/tasks", label: t('todaysWork'), icon: CalendarCheck },
    { href: "/search", label: t('search'), icon: Search },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center h-[68px]">
        {navItems.map((item) => {
          const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={`flex flex-col items-center justify-center w-full h-full space-y-1.5 ${isActive ? "text-primary" : "text-gray-500 hover:text-gray-900"}`}>
              <Icon size={26} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-xs font-semibold leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
