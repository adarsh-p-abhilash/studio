"use client";

import * as React from "react";
import {
  Activity,
  AlertTriangle,
  Computer,
  Globe,
  LayoutDashboard,
  PlusCircle,
  Search,
  Server,
  Settings,
  Share2,
  Signal,
  User,
  Workflow,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import {
  Sidebar,
  SidebarProvider,
  SidebarInset,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Logo } from "@/components/icons";

import { StatCard } from "@/components/dashboard/stat-card";
import { TrafficChart } from "@/components/dashboard/traffic-chart";
import { NetworkTopology } from "@/components/dashboard/network-topology";
import { FlowRulesManager } from "@/components/dashboard/flow-rules-manager";
import { PacketAnalysis } from "@/components/dashboard/packet-analysis";

export default function DashboardPage() {
  const { toast } = useToast();

  const handleNavClick = (feature: string) => {
    toast({
      title: "Coming Soon!",
      description: `The "${feature}" feature is not yet implemented.`,
    });
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="size-7 text-primary" />
            <h1 className="text-xl font-semibold">PacketPilot</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <LayoutDashboard />
                Dashboard
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => handleNavClick("Flows")}>
                <Workflow />
                Flows
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => handleNavClick("Alerts")}>
                <AlertTriangle />
                Alerts
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => handleNavClick("Settings")}>
                <Settings />
                Settings
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarGroup>
            <SidebarGroupLabel>Support</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => handleNavClick("Help")}>
                  Help
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => handleNavClick("Contact Us")}>
                  Contact Us
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 sm:px-6">
          <SidebarTrigger className="sm:hidden" />
          <Breadcrumb className="hidden font-medium md:flex">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <a href="#">Dashboard</a>
                </BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="relative ml-auto flex-1 md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="overflow-hidden rounded-full"
              >
                <Avatar>
                  <AvatarImage
                    src="https://picsum.photos/seed/1/100/100"
                    alt="User avatar"
                  />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleNavClick("Settings")}>Settings</DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleNavClick("Support")}>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleNavClick("Logout")}>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="flex-1 space-y-6 p-4 sm:p-6">
          <div className="flex items-center justify-between space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">
              Network Overview
            </h2>
            <div className="flex items-center space-x-2">
              <Button onClick={() => handleNavClick("Add New Device")}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add New Device
              </Button>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Packets"
              value="1.2M"
              icon={<Activity className="h-5 w-5 text-muted-foreground" />}
              description="+20.1% from last hour"
            />
            <StatCard
              title="Anomalies Detected"
              value="23"
              icon={
                <AlertTriangle className="h-5 w-5 text-destructive" />
              }
              description="+180.1% from last hour"
              valueClassName="text-destructive"
            />
            <StatCard
              title="Active Flows"
              value="573"
              icon={<Workflow className="h-5 w-5 text-muted-foreground" />}
              description="+19% from last hour"
            />
            <StatCard
              title="Controller Status"
              value="Online"
              icon={<Signal className="h-5 w-5 text-green-500" />}
              description="Connected to Ryu v4.34"
              valueClassName="text-green-500"
            />
          </div>
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
            <div className="xl:col-span-3">
              <TrafficChart />
            </div>
            <div className="xl:col-span-2">
              <NetworkTopology />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
            <div className="xl:col-span-3">
              <FlowRulesManager />
            </div>
            <div className="xl:col-span-2">
              <PacketAnalysis />
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
