import { Bell, BriefcaseBusiness, Building2, CalendarCheck, ChartColumn, ClipboardList, FolderOpen, GraduationCap, History, Inbox, LayoutDashboard, PanelsTopLeft, Search, Send, Settings, ShieldCheck, UserRound, Users, type LucideIcon } from "lucide-react";

export type PortalLink = { href: string; label: string; icon: LucideIcon };
export type PortalGroup = { title?: string; links: PortalLink[] };
const link = (href: string, label: string, icon: LucideIcon): PortalLink => ({ href, label, icon });

export const candidateNav: PortalGroup[] = [{
  links: [
    link("/candidate/dashboard", "Dashboard", LayoutDashboard),
    link("/candidate/profile", "My profile", UserRound),
    link("/candidate/education", "Education", GraduationCap),
    link("/candidate/experience", "Experience", BriefcaseBusiness),
    link("/candidate/documents", "Documents", FolderOpen),
    link("/candidate/jobs", "Find jobs", Search),
    link("/candidate/applications", "My applications", Send),
    link("/candidate/notifications", "Notifications", Bell),
    link("/candidate/settings", "Settings", Settings),
  ],
}];

export const adminNav: PortalGroup[] = [
  { links: [link("/admin/dashboard", "Dashboard", LayoutDashboard)] },
  { title: "Recruitment", links: [
    link("/admin/candidates", "Candidates", Users),
    link("/admin/applications", "Applications", Send),
    link("/admin/interviews", "Interviews", CalendarCheck),
    link("/admin/documents", "Documents", FolderOpen),
  ] },
  { title: "Business", links: [
    link("/admin/jobs", "Jobs", BriefcaseBusiness),
    link("/admin/employers", "Employers", Building2),
    link("/admin/inquiries", "Inquiries", Inbox),
    link("/admin/job-orders", "Job orders", ClipboardList),
  ] },
  { title: "Website", links: [link("/admin/cms", "Website content", PanelsTopLeft)] },
  { title: "Control", links: [
    link("/admin/reports", "Reports", ChartColumn),
    link("/admin/notifications", "Notifications", Bell),
    link("/admin/users", "Users and roles", ShieldCheck),
    link("/admin/activity", "Activity log", History),
    link("/admin/settings", "Settings", Settings),
  ] },
];
