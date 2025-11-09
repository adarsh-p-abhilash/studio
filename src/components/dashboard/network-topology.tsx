"use client";

import { Server, Network, Computer } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function NetworkTopology() {
  const Node = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
    <div className="flex flex-col items-center gap-2">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
        {icon}
      </div>
      <span className="text-xs font-medium">{label}</span>
    </div>
  );

  const Line = ({ className }: { className?: string }) => (
    <div className={`w-full h-px bg-border ${className}`} />
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Network Topology</CardTitle>
        <CardDescription>Visual representation of your VPC.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-4 h-[250px] pt-4">
        <Node icon={<Server className="text-primary" />} label="Ryu Controller" />
        <Line className="w-px h-6" />
        <div className="flex gap-16 items-center">
            <div className="flex flex-col items-center gap-2">
                <Node icon={<Network className="text-primary" />} label="Switch 1" />
                 <Line className="w-px h-4" />
                <div className="flex gap-4">
                    <Line className="w-4 h-px -mr-4 mt-6" />
                     <Node icon={<Computer />} label="Host A" />
                     <Node icon={<Computer />} label="Host B" />
                     <Line className="w-4 h-px -ml-4 mt-6" />
                </div>
            </div>
             <Line className="w-16 h-px -mt-16" />
             <div className="flex flex-col items-center gap-2">
                <Node icon={<Network className="text-primary" />} label="Switch 2" />
                 <Line className="w-px h-4" />
                <div className="flex gap-4">
                    <Line className="w-4 h-px -mr-4 mt-6" />
                     <Node icon={<Computer />} label="Host C" />
                     <Node icon={<Computer />} label="Host D" />
                     <Line className="w-4 h-px -ml-4 mt-6" />
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
