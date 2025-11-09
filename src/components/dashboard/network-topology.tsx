"use client";

import * as React from "react";
import { useState } from "react";
import { Server, Network, Computer, PlusCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Host = {
  id: string;
  label: string;
};

type SwitchNode = {
  id: string;
  label: string;
  hosts: Host[];
};

const initialSwitches: SwitchNode[] = [
  {
    id: "switch-1",
    label: "Switch 1",
    hosts: [
      { id: "host-a", label: "Host A" },
      { id: "host-b", label: "Host B" },
    ],
  },
  {
    id: "switch-2",
    label: "Switch 2",
    hosts: [
      { id: "host-c", label: "Host C" },
      { id: "host-d", label: "Host D" },
    ],
  },
];

export function NetworkTopology() {
  const [switches, setSwitches] = useState<SwitchNode[]>(initialSwitches);

  const addNetwork = () => {
    const newSwitchNumber = switches.length + 1;
    const newSwitch: SwitchNode = {
      id: `switch-${newSwitchNumber}`,
      label: `Switch ${newSwitchNumber}`,
      hosts: [
        { id: `host-${String.fromCharCode(65 + (newSwitchNumber - 1) * 2)}`, label: `Host ${String.fromCharCode(65 + (newSwitchNumber - 1) * 2)}` },
        { id: `host-${String.fromCharCode(66 + (newSwitchNumber - 1) * 2)}`, label: `Host ${String.fromCharCode(66 + (newSwitchNumber - 1) * 2)}` },
      ],
    };
    setSwitches((prev) => [...prev, newSwitch]);
  };


  const Node = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
    <div className="flex flex-col items-center gap-2">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
        {icon}
      </div>
      <span className="text-xs font-medium text-center">{label}</span>
    </div>
  );

  const Line = ({ className }: { className?: string }) => (
    <div className={`shrink-0 bg-border ${className}`} />
  );

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Network Topology</CardTitle>
          <CardDescription>Visual representation of your VPC.</CardDescription>
        </div>
        <Button size="sm" onClick={addNetwork}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Network
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-4 h-[300px] pt-4 overflow-x-auto">
        <Node icon={<Server className="text-primary" />} label="Ryu Controller" />
        <Line className="w-px h-6" />
        <div className="flex items-start gap-8 px-4">
          {switches.map((switchNode, index) => (
            <React.Fragment key={switchNode.id}>
              {index > 0 && <Line className="w-16 h-px -mt-16" />}
              <div className="flex flex-col items-center gap-2">
                <Node icon={<Network className="text-primary" />} label={switchNode.label} />
                <Line className="w-px h-4" />
                <div className="flex gap-4">
                  <Line className="w-4 h-px -mr-4 mt-6" />
                  {switchNode.hosts.map((host) => (
                    <Node key={host.id} icon={<Computer />} label={host.label} />
                  ))}
                  <Line className="w-4 h-px -ml-4 mt-6" />
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
