"use client";

import { useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { analyzeTraffic } from "@/app/actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const exampleTraffic = `
10:35:15.123456 IP 192.168.1.10.54321 > 8.8.8.8.53: 12345+ A? google.com. (28)
10:35:15.234567 IP 8.8.8.8.53 > 192.168.1.10.54321: 12345 1/0/0 A 172.217.14.238 (44)
10:35:18.456789 ARP, Request who-has 192.168.1.1, tell 192.168.1.10
10:35:18.456999 ARP, Reply 192.168.1.1 is-at 00:1a:2b:3c:4d:5e
10:35:20.876543 IP 172.217.16.1.http > 192.168.1.10.12345: Flags [S.], seq 0, win 65535, options [mss 1460]
10:35:22.111111 IP 10.0.0.5.1234 > 239.255.255.250.1900: UDP, length 150
10:35:25.333333 IP 192.168.1.105.ssh > 192.168.1.1.1023: Flags [F.], seq 1, ack 2, win 1024
`;

export function PacketAnalysis() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [trafficData, setTrafficData] = useState(exampleTraffic);

  const handleAnalysis = async () => {
    setIsLoading(true);
    setAnalysisResult(null);
    const result = await analyzeTraffic({ networkTrafficData: trafficData });
    setIsLoading(false);

    if (result.success && result.data) {
      setAnalysisResult(result.data.anomalousTrafficReport);
      toast({
        title: "Analysis Complete",
        description: "Anomalous traffic patterns have been identified.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: result.error,
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Anomalous Traffic Detection</CardTitle>
        <CardDescription>
          Use AI to analyze network traffic and find suspicious activity.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="Paste network traffic data here..."
          className="min-h-[178px] font-code text-xs"
          value={trafficData}
          onChange={(e) => setTrafficData(e.target.value)}
        />
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-4">
        <Button onClick={handleAnalysis} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            "Analyze Traffic"
          )}
        </Button>
        {analysisResult && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>AI Analysis Report</AlertTitle>
            <AlertDescription className="font-code text-destructive-foreground/90">
              <pre className="whitespace-pre-wrap">{analysisResult}</pre>
            </AlertDescription>
          </Alert>
        )}
      </CardFooter>
    </Card>
  );
}
