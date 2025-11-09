"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { RefreshCw } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

const generateRandomTraffic = () => {
  const protocols = ["TCP", "UDP", "ICMP"];
  const ips = Array.from({ length: 10 }, () =>
    `192.168.1.${Math.floor(Math.random() * 254) + 1}`
  );
  const ports = Array.from({ length: 20 }, () =>
    Math.floor(Math.random() * 65535) + 1
  );

  const generateLogEntry = () => {
    const timestamp = new Date(Date.now() - Math.random() * 60000).toISOString();
    const protocol = protocols[Math.floor(Math.random() * protocols.length)];
    const srcIp = ips[Math.floor(Math.random() * ips.length)];
    const dstIp = ips[Math.floor(Math.random() * ips.length)];
    const srcPort = ports[Math.floor(Math.random() * ports.length)];
    const dstPort = ports[Math.floor(Math.random() * ports.length)];
    const length = Math.floor(Math.random() * 1500);
    const info = `Source: ${srcIp}:${srcPort}, Dest: ${dstIp}:${dstPort}, Length: ${length}`;

    return `${timestamp} - ${protocol} - ${info}`;
  };

  return Array.from({ length: 20 }, generateLogEntry).join("\n");
};

export function TrafficViewer() {
  const [trafficData, setTrafficData] = useState(generateRandomTraffic);

  const handleGenerateTraffic = () => {
    setTrafficData(generateRandomTraffic());
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Live Traffic Viewer</CardTitle>
          <CardDescription>
            A real-time stream of network packets.
          </CardDescription>
        </div>
        <Button size="sm" onClick={handleGenerateTraffic}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Generate Traffic
        </Button>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] w-full rounded-md border">
            <Textarea
              readOnly
              value={trafficData}
              className="h-full w-full border-0 font-code text-xs"
              placeholder="No traffic data."
            />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
