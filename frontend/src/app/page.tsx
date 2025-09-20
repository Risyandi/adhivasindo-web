"use client";

import { useEffect, useMemo, useState } from "react";
import { useDashboardStore } from "@/lib/store/dashboard-store";
import SkipLink from "@/components/SkipLink";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarRail,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar } from "@/components/ui/calendar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Home() {
  const { sidebarOpen, toggleSidebar, month, setMonth, search, setSearch, schedule } = useDashboardStore();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  // Optional: enable dark theme locally to match design
  useEffect(() => {
    // nothing needed; wrapper div uses className="dark"
  }, []);

  const modules = useMemo(
    () => [
      {
        id: "mod-programming",
        title: "Pemrograman",
        color: "from-indigo-500 to-purple-500",
        image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop",
        description: "Pelajari konsep dasar pemrograman modern dengan teknologi terkini seperti React, Angular, dan JavaScript ES6+. Modul ini mencakup best practices dalam pengembangan aplikasi web.",
        points: 1234,
      },
      {
        id: "mod-creative-marketing",
        title: "Creative Marketing",
        color: "from-rose-400 to-orange-300",
        image: "https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?q=80&w=1200&auto=format&fit=crop",
        description: "Kuasai strategi pemasaran kreatif dan digital marketing. Pelajari cara membuat konten yang menarik, analisis pasar, dan teknik promosi yang efektif di era digital.",
        points: 980,
      },
      {
        id: "mod-msdm",
        title: "Management SDM",
        color: "from-amber-300 to-yellow-400",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
        description: "Pelajari manajemen sumber daya manusia modern meliputi rekrutmen, pengembangan karyawan, evaluasi kinerja, dan strategi retensi talenta terbaik.",
        points: 860,
      },
    ],
    []
  );

  const students = [
    { rank: 1, name: "Parija Faiza", className: "L1", module: "PEMROGRAMAN", point: 1234 },
    { rank: 2, name: "Ari", className: "L1", module: "MARKETING", point: 1180 },
    { rank: 3, name: "Nia", className: "L2", module: "MSDM", point: 1105 },
  ];

  return (
    <div className="dark min-h-screen w-full overflow-x-hidden">
      <SkipLink />
      <div
        className={
          `w-full grid grid-cols-1 ${sidebarOpen ? "lg:grid-cols-[280px_1fr]" : "lg:grid-cols-1"} min-h-screen`
        }
      >
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? "hidden lg:block" : "hidden"} border-r border-border bg-sidebar text-sidebar-foreground`} aria-label="Left navigation sidebar" aria-hidden={!sidebarOpen}>
          <SidebarProvider>
            <Sidebar>
              <SidebarHeader>
                <div className="px-4 py-3 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600" aria-hidden />
                  <span className="text-sm font-semibold">adhivasindo</span>
                </div>
              </SidebarHeader>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupLabel>Menu</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {[
                        { id: "dashboard", label: "Dashboard" },
                        { id: "modul", label: "Modul" },
                        { id: "peserta", label: "Peserta" },
                        { id: "group-chat", label: "Group Chat" },
                        { id: "pemateri", label: "Pemateri" },
                      ].map((item) => (
                        <SidebarMenuItem key={item.id}>
                          <SidebarMenuButton asChild>
                            <button className="w-full text-left px-4 py-2 rounded-md hover:bg-sidebar-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring" aria-label={item.label}>
                              {item.label}
                            </button>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup>
                  <SidebarGroupLabel>Profile</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {[
                        { id: "settings", label: "Settings" },
                        { id: "calendar", label: "Kalender" },
                      ].map((item) => (
                        <SidebarMenuItem key={item.id}>
                          <SidebarMenuButton asChild>
                            <button className="w-full text-left px-4 py-2 rounded-md hover:bg-sidebar-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring" aria-label={item.label}>
                              {item.label}
                            </button>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              </SidebarContent>
              <SidebarFooter>
                <div className="p-4">
                  <Button variant="destructive" className="w-full" aria-label="Log out">
                    Log Out
                  </Button>
                </div>
              </SidebarFooter>
              <SidebarRail />
            </Sidebar>
          </SidebarProvider>
        </aside>

        {/* Main + Right */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">
          {/* Main */}
          <main id="main" role="main" className="px-4 sm:px-6 py-6">
            {/* Top bar */}
            <div className="flex items-center gap-3 justify-between flex-wrap">
              <h1 className="text-lg sm:text-xl font-semibold">Learning Management System</h1>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <label htmlFor="search" className="sr-only">Search class</label>
                <Input
                  id="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search class..."
                  className="w-full sm:w-64"
                />
                <Button onClick={toggleSidebar} variant="secondary" aria-pressed={sidebarOpen} aria-label="Toggle sidebar">
                  Menu
                </Button>
              </div>
            </div>

            {/* Hero */}
            <Card className="mt-6 overflow-hidden">
              <CardHeader>
                <CardTitle className="sr-only">Current Program</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="p-6 sm:p-8 bg-gradient-to-r from-indigo-500/90 to-purple-500/90 text-white rounded-lg m-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wide mb-1 opacity-90">Pemrograman</p>
                      <h2 className="text-xl sm:text-2xl font-bold">Pemrograman Frontend Modern dengan React dan Angular</h2>
                      <p className="mt-2 text-sm opacity-90 max-w-2xl">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse quis velit fermentum iaculis at id libero.
                      </p>
                      <div className="mt-3 flex gap-4 text-sm opacity-95">
                        <div className="flex items-center gap-2" aria-label="Pemateri">
                          <span className="i-lucide-user h-4 w-4" aria-hidden />
                          <span>Pemateri by Josep</span>
                        </div>
                        <div className="flex items-center gap-2" aria-label="Tanggal">
                          <span className="i-lucide-calendar h-4 w-4" aria-hidden />
                          <time dateTime="2025-06-14">14-06-2025</time>
                        </div>
                      </div>
                    </div>
                    <Button variant="default" className="shrink-0">Mulai Learning</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Modules */}
            <section aria-labelledby="modules-heading" className="mt-8">
              <div className="flex items-center justify-between">
                <h2 id="modules-heading" className="text-base sm:text-lg font-semibold">Modul Kompetensi</h2>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {modules
                  .filter((m) => m.title.toLowerCase().includes(search.toLowerCase()))
                  .map((m) => (
                    <Card key={m.id} className="overflow-hidden">
                      <div className="aspect-video w-full overflow-hidden">
                        <img
                          src={m.image}
                          alt={`Ilustrasi ${m.title}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <CardHeader>
                        <CardTitle className="text-base">{m.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Badge variant="secondary">Materi Kompetensi</Badge>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {m.description}
                        </p>
                        <div className="h-2 w-full rounded-full bg-secondary">
                          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" aria-hidden />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </section>

            {/* Students table */}
            <section aria-labelledby="scores-heading" className="mt-8">
              <h2 id="scores-heading" className="text-base sm:text-lg font-semibold mb-3">Nilai Peserta</h2>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rank</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Modul</TableHead>
                      <TableHead>Point</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((s) => (
                      <TableRow key={s.rank}>
                        <TableCell>{s.rank}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-green-400" aria-hidden />
                            {s.name}
                          </div>
                        </TableCell>
                        <TableCell>{s.className}</TableCell>
                        <TableCell>{s.module}</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center justify-center rounded-md bg-emerald-500/15 px-2 py-1 text-emerald-600 dark:text-emerald-300 text-xs font-medium">
                            {s.point.toLocaleString()} Point
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </section>
          </main>

          {/* Right panel */}
          <aside className="px-4 sm:px-6 py-6 border-l border-border hidden xl:block" aria-label="Right sidebar with calendar and schedule">
            <div className="flex items-center gap-3 mb-4">
              <Avatar>
                <AvatarImage src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop" alt="User profile" />
                <AvatarFallback>JL</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <p className="font-semibold">Selamat Datang, Juliana</p>
                <p className="text-muted-foreground">Di LMS by Adhivasindo</p>
              </div>
            </div>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-sm">{month.toLocaleString(undefined, { month: "long", year: "numeric" })}</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  month={month}
                  onMonthChange={setMonth}
                  aria-label="Calendar"
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            <section aria-labelledby="schedule-heading">
              <h3 id="schedule-heading" className="text-sm font-semibold mb-3">Jadwal Pemateri</h3>
              <ol className="space-y-3">
                {schedule.map((item) => (
                  <li key={item.id} className="flex items-start gap-3">
                    <span className={`mt-1 h-3 w-3 rounded ${item.color}`} aria-hidden />
                    <div>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.time} WIB</p>
                    </div>
                  </li>
                ))}
              </ol>
              <img
                src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop"
                alt="Ilustrasi teknologi"
                className="mt-4 rounded-lg"
              />
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}