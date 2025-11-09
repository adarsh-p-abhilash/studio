"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PlusCircle, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { FlowRule } from "@/lib/types";

const initialRules: FlowRule[] = [
  { id: "1", priority: 100, sourceIp: "10.0.0.1", destinationIp: "10.0.0.2", protocol: "TCP", action: "ALLOW" },
  { id: "2", priority: 100, sourceIp: "10.0.0.3", destinationIp: "ANY", protocol: "UDP", action: "ALLOW" },
  { id: "3", priority: 50, sourceIp: "ANY", destinationIp: "ANY", protocol: "ICMP", action: "ALLOW" },
  { id: "4", priority: 10, sourceIp: "ANY", destinationIp: "ANY", protocol: "ANY", action: "DROP" },
];

const ruleSchema = z.object({
  priority: z.coerce.number().min(1, "Priority is required."),
  sourceIp: z.string().min(1, "Source IP is required."),
  destinationIp: z.string().min(1, "Destination IP is required."),
  protocol: z.enum(["TCP", "UDP", "ICMP", "ANY"]),
  action: z.enum(["ALLOW", "DROP"]),
});

export function FlowRulesManager() {
  const [rules, setRules] = useState<FlowRule[]>(initialRules);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<z.infer<typeof ruleSchema>>({
    resolver: zodResolver(ruleSchema),
    defaultValues: {
      priority: 100,
      sourceIp: "ANY",
      destinationIp: "ANY",
      protocol: "ANY",
      action: "ALLOW",
    },
  });

  function onSubmit(values: z.infer<typeof ruleSchema>) {
    const newRule: FlowRule = {
      id: crypto.randomUUID(),
      ...values,
    };
    setRules((prev) => [...prev, newRule].sort((a, b) => b.priority - a.priority));
    form.reset();
    setIsDialogOpen(false);
  }

  function deleteRule(id: string) {
    setRules((prev) => prev.filter((rule) => rule.id !== id));
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Flow Rule Management</CardTitle>
          <CardDescription>
            View, add, and manage OpenFlow rules.
          </CardDescription>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <PlusCircle className="mr-2 h-4 w-4" /> Add Rule
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Flow Rule</DialogTitle>
              <DialogDescription>
                Define a new rule to control packet flow.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="sourceIp" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Source IP</FormLabel>
                        <FormControl><Input placeholder="10.0.0.1" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="destinationIp" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Destination IP</FormLabel>
                        <FormControl><Input placeholder="10.0.0.2" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <FormField control={form.control} name="protocol" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Protocol</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="TCP">TCP</SelectItem>
                          <SelectItem value="UDP">UDP</SelectItem>
                          <SelectItem value="ICMP">ICMP</SelectItem>
                          <SelectItem value="ANY">ANY</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}/>
                   <FormField control={form.control} name="priority" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Priority</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField control={form.control} name="action" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Action</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="ALLOW">ALLOW</SelectItem>
                          <SelectItem value="DROP">DROP</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}/>
                </div>
                <DialogFooter>
                  <Button type="submit">Deploy Rule</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Priority</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Protocol</TableHead>
                <TableHead>Action</TableHead>
                <TableHead className="text-right">Manage</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rules.map((rule) => (
                <TableRow key={rule.id}>
                  <TableCell>{rule.priority}</TableCell>
                  <TableCell className="font-code">{rule.sourceIp}</TableCell>
                  <TableCell className="font-code">{rule.destinationIp}</TableCell>
                  <TableCell>{rule.protocol}</TableCell>
                  <TableCell>
                    <Badge variant={rule.action === "DROP" ? "destructive" : "secondary"}>
                      {rule.action}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => deleteRule(rule.id)}>
                      <Trash2 className="h-4 w-4 text-muted-foreground" />
                      <span className="sr-only">Delete rule</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
